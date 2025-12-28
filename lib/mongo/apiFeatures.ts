import mongoose, {Query} from 'mongoose';
import {ParsedUrlQuery} from 'querystring';

const excludeFields = ['page', 'sort', 'limit', 'fields', 'include', 'search'];

export class APIFeatures {
  query: Query<any, any>;
  queryString: ParsedUrlQuery;
  count: number | undefined;
  searchFields: string[];

  constructor(
    query: Query<any, any>,
    queryString: ParsedUrlQuery,
    options?: {searchFields: string[]},
  ) {
    this.query = query;
    this.queryString = queryString;
    this.count = undefined;
    this.searchFields = options?.searchFields || [];
  }
  include() {
    if (this.queryString.include) {
      const includeArray = (this.queryString.include as string)
        .split(',')
        .map(el => new mongoose.Types.ObjectId(el));
      const includeQuery: Record<string, any> = {_id: {$in: includeArray}};
      const queryObject: Record<string, any> = {
        ...this.queryString,
        ...includeQuery,
      };

      excludeFields.forEach(el => delete queryObject[el]);
      let queryStr = JSON.stringify(queryObject);
      queryStr = queryStr.replace(
        /\b(gte|eq|gt|nin|lte|lt )\b/g,
        match => `$${match}`,
      );
      this.query = this.query.find(JSON.parse(queryStr));
      return this;
    } else {
      return this;
    }
  }
  sort() {
    if (this.queryString.include) {
      return this;
    }
    if (this.queryString.sort || this.queryString.sortby) {
      const sortBy = this.queryString.sort
        ? (this.queryString.sort as string).split(',').join(' ')
        : (this.queryString.sortby as string).split(',').join(' ');
      this.query = this.query.sort(sortBy);
    } else {
      this.query = this.query;
    }

    return this;
  }
  limitFields() {
    if (this.queryString.include) {
      return this;
    }
    if (this.queryString.fields) {
      const fields = (this.queryString.fields as string).split(',').join(' ');
      this.query = this.query.select(fields);
    } else {
      //TODO: ver que pasa ya que el plugin de toJSON elimina los campos privados y _v
      // this.query = this.query.select('-__v -_createdAt -_updatedAt');
    }

    return this;
  }
  filter() {
    if (this.queryString.include) {
      return this;
    }
    const queryObject = {...this.queryString};
    excludeFields.forEach(el => delete queryObject[el]);
    let queryStr = JSON.stringify(queryObject);
    queryStr = queryStr.replace(
      /\b(gte|eq|gt|lte|nin|in|lt)\b/g,
      match => `$${match}`,
    );
    const parsedQuery = JSON.parse(queryStr);

    // Added to query items in arrays
    Object.keys(parsedQuery).forEach(key => {
      // Check for 'in' operations on array fields
      if (key.endsWith('[$in]')) {
        const newKey = key.replace('[$in]', '');
        parsedQuery[newKey] = {$in: parsedQuery[key].split(',')};
        delete parsedQuery[key];
      } else {
        parsedQuery[key] = parsedQuery[key].split(',');
      }
    });
    // Object.keys(parsedQuery).forEach((key) => {
    //   parsedQuery[key] = parsedQuery[key].split(',');
    // });
    this.query = this.query.find(parsedQuery);
    return this;
  }
  search() {
    if (
      this.queryString.search &&
      this.queryString.search.length > 0 &&
      this.searchFields.length > 0
    ) {
      this.searchFields = this.searchFields.filter(
        field => !field.includes('.'),
      );
      const searchQuery = {
        $or: this.searchFields.map(field => ({
          [field]: {$regex: this.queryString.search, $options: 'i'},
        })),
      };
      this.query = this.query.find(searchQuery);
    }
    return this;
  }
  async getCount() {
    this.count = await this.query.clone().countDocuments();
    this.query = this.query;
    return this;
  }
  paginate() {
    if (this.queryString.include) {
      return this;
    }
    const page = Number(this.queryString.page) || 1;
    const limit = Number(this.queryString.limit) || 10000;
    const skip = (page - 1) * limit;

    this.query = this.query.skip(skip).limit(limit);

    return this;
  }
}
