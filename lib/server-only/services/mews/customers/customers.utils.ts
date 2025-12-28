import connectMongo, {Customers} from '@/lib/mongo';

import {cleanName, generateEmail} from '../mews.helper';

export const processCustomer = async (ownerCustomer, session) => {
  await connectMongo();
  const customerName = cleanName(
    `${ownerCustomer.firstName || ''} ${ownerCustomer.lastName || ''}`,
    ownerCustomer.secondLastName,
  );

  const customerEmail = ownerCustomer.email;

  if (!customerName || !customerEmail) return null;

  try {
    let user = await Customers.findOne({email: customerEmail});

    if (!user) {
      user = await Customers.findOne({name: customerName});
    }

    if (!user && ownerCustomer.phone) {
      user = await Customers.findOne({phone: ownerCustomer.phone});
    }

    if (!user) {
      user = new Customers({
        displayName: customerName,
        ...ownerCustomer,
      });
    } else {
      user.email = customerEmail;
      user.name = customerName;
      user.phone = ownerCustomer.phone || user.phone;
    }

    await user.save();
    return user;
  } catch (error) {
    console.error('Error processing customer:', error);
    throw error;
  }
};
