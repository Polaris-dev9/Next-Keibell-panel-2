import axios from 'axios';
import moment from 'moment';
import mongoose from 'mongoose';

import {getAllReservationsService} from '@/lib/server-only/services/mews';
import {getAllCustomersService} from '@/lib/server-only/services/mews/customers/customers.service';
import {Customer} from '@/lib/server-only/services/mews/customers/customers.type';
import {
  MewsReservationsRequestBody,
  ReservationResponse,
} from '@/lib/server-only/services/mews/reservations/reservations.type';
import {getAllResourcesService} from '@/lib/server-only/services/mews/resources/resources.service';
import {Resource} from '@/lib/server-only/services/mews/resources/resources.type';

import {Reservations} from './Reservations';
import toJSON from './plugins/toJSON';
import {IProperty} from './types/properties.type';

const propertySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    services: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: 'Services',
      required: false,
    },
    stripeAccountId: {
      type: String,
      required: false,
      private: true,
    },
    hasRemoteOpening: {
      type: Boolean,
      default: true,
    },
    wifiAddress: {
      type: String,
      required: false,
    },
    wifiPassword: {
      type: String,
      required: false,
    },
    category: {
      type: String,
      required: false,
    },
    mewsClientToken: {
      type: String,
      required: false,
      private: true,
    },
    mewsAccessToken: {
      type: String,
      required: false,
      private: true,
    },
    mewsClient: {
      type: String,
      required: false,
      private: true,
    },
    _createdAt: {
      type: Number,
      select: false,
    },
    _updatedAt: {
      type: Number,
      select: false,
    },
  },
  {
    timestamps: {
      currentTime: () => Math.floor(Date.now() / 1000),
      createdAt: '_createdAt',
      updatedAt: '_updatedAt',
    },
    toJSON: {virtuals: true},
    toObject: {virtuals: true},
  },
);

propertySchema.plugin(toJSON);

interface IPropertyMethods {
  getMewsAccessToken(): Promise<string>;
  getMewsReservations(): Promise<any[]>;
  getMewsClientToken(): Promise<string>;
}

type PropertyModel = mongoose.Model<mongoose.Document & IPropertyMethods>;

propertySchema.methods.getMewsAccessToken = async function () {
  return this.mewsAccessToken;
};

propertySchema.methods.getMewsClientToken = async function () {
  return this.mewsClientToken;
};

propertySchema.methods.getMewsReservations = async function (): Promise<{
  reservations: ReservationResponse[];
  customers: Customer[];
}> {
  let allReservations: ReservationResponse[] = [];
  let allCustomers: Customer[] = [];
  let allResources: Resource[] = [];
  let cursor: string | null = null;

  do {
    const body: MewsReservationsRequestBody = {
      ClientToken: this.mewsClientToken,
      AccessToken: this.mewsAccessToken,
      Client: this.mewsClient,
      StartUtc: moment().startOf('day').toISOString(), // Desde el inicio de hoy
      TimeFilter: 'Start', // Filtrar por fecha de inicio
      Limitation: {
        Count: 1000,
        Cursor: cursor,
      },
    };

    const res = await getAllReservationsService(body);

    if (res.Reservations.length) {
      allReservations = [...allReservations, ...res.Reservations];

      const resourcesIds = Array.from(
        new Set(
          res.Reservations.filter(
            reservation => reservation.resourceId !== null,
          ).map(reservation => reservation.resourceId),
        ),
      ) as string[];
      const resources = await getAllResourcesService({
        ClientToken: this.mewsClientToken,
        AccessToken: this.mewsAccessToken,
        Client: this.mewsClient,
        ResourceIds: resourcesIds,
      });
      allResources = [...allResources, ...resources.Resources];
      const customersIds = Array.from(
        new Set(
          res.Reservations.filter(
            reservation => reservation.accountType === 'Customer',
          ).map(reservation => reservation.accountId),
        ),
      );
      const customers = await getAllCustomersService({
        ClientToken: this.mewsClientToken,
        AccessToken: this.mewsAccessToken,
        Client: this.mewsClient,
        CustomerIds: customersIds,
        Limitation: {
          Count: 1000,
        },
      });
      allCustomers = [...allCustomers, ...customers.Customers];
    }
    cursor = res.Cursor;
  } while (cursor);

  return {
    reservations: allReservations,
    customers: allCustomers,
    resources: allResources,
  };
};

export const Properties =
  (mongoose.models.Properties as PropertyModel) ||
  mongoose.model<mongoose.Document & IPropertyMethods>(
    'Properties',
    propertySchema,
  );

export type {IProperty};
