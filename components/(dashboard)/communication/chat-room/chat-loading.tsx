import React from 'react';

import {LucidePaperclip} from 'lucide-react';

import {Skeleton} from '@/components/primitives/skeleton';

function ChatLoading() {
  return (
    <>
      <div className="px-4 py-2 bg-white flex items-center justify-between">
        <Skeleton className="h-12 w-12 rounded-full" />
      </div>
      <div className="px-4 list-none mb-0 h-full max-h-full bg-no-repeat bg-center bg-cover overflow-hidden ">
        <ul>
          {[...Array(10)].map((item, index) => {
            return (
              <React.Fragment key={index}>
                <li key={index} className="text-end mb-2">
                  <div className="inline-block bg-white p-2 rounded-md shadow">
                    <div className="flex mb-3">
                      <div className={`relative`}>
                        <div>
                          <Skeleton className="w-11 h-11 rounded-full bg-gray-200" />
                        </div>
                      </div>
                      <div className="ms-2 max-w-lg">
                        <div className=" pb-2 w-full">
                          <ul
                            role="list"
                            className="divide-y divide-gray-100 rounded-md border border-gray-200"
                          >
                            <li className="flex items-center justify-between py-4 pl-4 pr-5 text-caption1 leading-6">
                              <div className="flex w-0 flex-1 items-center">
                                <LucidePaperclip
                                  className="h-5 w-5 flex-shrink-0 text-gray-400 mr-4"
                                  aria-hidden="true"
                                />
                              </div>
                              <div className="ml-8 mx-4">
                                <Skeleton className="w-56 h-3 bg-gray-200 mb-4" />
                                <Skeleton className="w-50 h-3 bg-gray-200" />
                              </div>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              </React.Fragment>
            );
          })}
        </ul>
      </div>
    </>
  );
}

export default ChatLoading;
