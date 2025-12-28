import React from 'react';

import Row from './row';
import useTimelineStore from './store';

function Rows({data}) {
  return (
    <div className="h-full max-h-full ">
      {data.map((room, index) => {
        return <Row key={index} {...room} />;
      })}
    </div>
  );
}

export default Rows;
