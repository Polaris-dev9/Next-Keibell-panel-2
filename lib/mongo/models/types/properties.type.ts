import mongoose from 'mongoose';

export interface IProperty {
  id: string;
  name: string;
  description?: string;
  isActive: boolean;
  services?: mongoose.Types.ObjectId[];
  stripeAccountId?: string;
  hasRemoteOpening: boolean;
  wifiAddress?: string;
  wifiPassword?: string;
  category?: string;
  _createdAt: number;
  _updatedAt: number;
}
