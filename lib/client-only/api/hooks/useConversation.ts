import {useQuery} from '@tanstack/react-query';

import {conversationsService} from '../services/conversations/conversations.service';

export type UseConversationProps = {
  enabled?: boolean;
  id: string;
};
const useConversation = ({id, enabled}: UseConversationProps) =>
  useQuery({
    queryKey: ['conversations', id],
    queryFn: () => conversationsService.getById(id),
    enabled,
  });

export default useConversation;
