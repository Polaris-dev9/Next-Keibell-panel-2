import {Messages} from '@/lib/mongo';
import handlerFactory from '@/lib/server-only/api/utils/handlerFactory';

export const GET = handlerFactory.getAll(Messages, [
  {path: '_owner', select: 'displayName email cover'},
]);
