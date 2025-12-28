import React from 'react';

function TodayMarker() {
  return (
    <div className="absolute inset-0 flex justify-center pointer-events-none">
      <div className="h-full w-[1px] today-marker bg-primary" />
    </div>
  );
}

export default TodayMarker;
