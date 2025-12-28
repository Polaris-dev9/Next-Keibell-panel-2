import {Conversations} from '@/lib/mongo';
import handlerFactory from '@/lib/server-only/api/utils/handlerFactory';

export const GET = handlerFactory.getOne(Conversations, [
  {path: 'customer', select: 'displayName email phone'},
]);
