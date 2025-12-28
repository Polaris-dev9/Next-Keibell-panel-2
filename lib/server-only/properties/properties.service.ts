import connectMongo, {Properties} from '@/lib/mongo';
import {APIFeatures} from '@/lib/mongo';

export const getAllProperties = async (query = {}) => {
  await connectMongo();
  const properties = await Properties.find();

  const propertiesList = properties;
  return propertiesList;
};
