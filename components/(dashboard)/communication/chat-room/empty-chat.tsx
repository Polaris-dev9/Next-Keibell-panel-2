import React from 'react';

import MessageCircleIcon from '@/assets/svg/message-circle';

function EmptyChat() {
  return (
    <div className="border-dashed border rounded-lg col-span-8 xl:col-span-9 border-gray-500">
      <div className="flex flex-col justify-center items-center h-full gap-2">
        <MessageCircleIcon className="w-8 h-8 text-gray-500" />
        <div className="text-center ">
          <p className="tex-md text-gray-700">
            No hay ninguna conversación abierta.
          </p>
          <p className="text-md text-secondary-purple underline cursor-pointer">
            Crear una nueva.
          </p>
        </div>
      </div>
    </div>
  );
}

export default EmptyChat;
