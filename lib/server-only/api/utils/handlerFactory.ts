import {NextRequest, NextResponse} from 'next/server';

import {auth} from 'firebase-admin';
import {Document, Model, PopulateOptions} from 'mongoose';

import connectMongo, {APIFeatures} from '@/lib/mongo';
import {authenticatedMiddleware} from '@/lib/server-only/middleware/authenticated';

import {parseUser} from './handlerFactory.parser';

const getAll = (
  Model: Model<Document>,
  popOptions?: PopulateOptions | PopulateOptions[],
  options = {searchFields: []},
) => {
  return authenticatedMiddleware(
    async (
      request: NextRequest,
      route: {params: Promise<Record<string, string>>},
      user: auth.UserRecord | null,
    ) => {
      const {searchParams} = new URL(request.url);
      const query = Object.fromEntries(searchParams);
      const restrictedModels = ['Messages'];
      let queryOptions = {};
      if (restrictedModels.includes(Model.modelName)) {
        queryOptions = {
          _owner: parseUser(user),
        };
      }

      await connectMongo();
      const _popOptions = popOptions || [];
      const docs = new APIFeatures(
        Model.find({}, {}, {user: parseUser(user)}).populate(_popOptions),
        query,
        options,
      )
        .include()
        .filter()
        .search()
        .sort()
        .limitFields();

      if (query.limit) {
        await docs.getCount();
      }

      docs.paginate();
      const results = await docs.query;
      const page = Number(query.page) * 1 || undefined;
      return NextResponse.json(
        {
          success: true,
          data: results,
          length: results.length,
          totalCount: docs.count,
          page,
        },
        {status: 200},
      );
    },
  );
};
const getOne = (
  Model: Model<Document>,
  popOptions?: PopulateOptions | PopulateOptions[],
) => {
  return authenticatedMiddleware(
    async (
      request: NextRequest,
      route: {params: Promise<Record<string, string>>},
      user,
    ) => {
      const {id} = await route.params;
      await connectMongo();
      const _popOptions = popOptions || [];
      const doc = await Model.findById(
        id,
        {},
        {user: parseUser(user)},
      ).populate(_popOptions);
      if (!doc) {
        return NextResponse.json(
          {success: false, message: 'No document found with that ID'},
          {status: 404},
        );
      }
      return NextResponse.json({success: true, data: doc}, {status: 200});
    },
  );
};
const updateOne = (Model: Model<Document>) => {
  return authenticatedMiddleware(
    async (
      request: NextRequest,
      route: {params: Promise<Record<string, string>>},
      user,
    ) => {
      const {id} = await route.params;
      await connectMongo();
      const body = await request.json();
      const doc = await Model.findByIdAndUpdate(id, body, {
        user: parseUser(user),
      });
      // console.log(doc);
      if (!doc) {
        return NextResponse.json(
          {success: false, message: 'No document found with that ID'},
          {status: 404},
        );
      }
      return NextResponse.json({success: true, data: doc}, {status: 200});
    },
  );
};
const createOne = (Model: Model<Document>) => {
  return authenticatedMiddleware(
    async (
      request: NextRequest,
      route: {params: Promise<Record<string, string>>},
      user,
    ) => {
      await connectMongo();
      const body = await request.json();
      try {
        const doc = await Model.create(body);
        return NextResponse.json({success: true, data: doc}, {status: 201});
      } catch (error) {
        return NextResponse.json(
          {success: false, message: error},
          {status: 400},
        );
      }
    },
  );
};

export default {
  getAll,
  getOne,
  createOne,
  updateOne,
};
