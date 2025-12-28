import React, {Suspense} from 'react';

import ChatContainer from '@/components/(dashboard)/communication/chat-room/chat-container';
import ChatSidebar from '@/components/(dashboard)/communication/chat-room/chat-sidebar';

function Chat() {
  return (
    <Suspense>
      <div className="w-full max-h-full h-full p-6 max-w-full">
        <div className="w-full h-full max-h-full grid grid-cols-12 gap-4 ">
          <ChatSidebar />
          <ChatContainer />
        </div>
      </div>
    </Suspense>
  );
}

export default Chat;
