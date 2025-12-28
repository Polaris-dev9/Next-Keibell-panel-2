'use client';

import React, {useEffect, useRef, useState} from 'react';
import {DndProvider} from 'react-dnd';
import {HTML5Backend} from 'react-dnd-html5-backend';

import TimelineControl from './control';
import CustomDragLayer from './custom-drag-layer';
import DateHeader from './date-header';
import Rows from './rows';
import SectionHeader from './section-header';
import TimelineSidebar from './sidebar';
import useTimelineStore from './store';
import TimelineProvider from './timeline-provider';

const MyTimeline = ({data}: {data: any[]}) => {
  const {setData} = useTimelineStore();

  const sidebarRef = useRef<null | HTMLDivElement>(null);
  const contentRef = useRef<null | HTMLDivElement>(null);
  const horizontalScrollRef = useRef<null | HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [isPanning, setIsPanning] = useState(false);
  const panStartXRef = useRef(0);
  const panScrollLeftRef = useRef(0);
  const isPanningRef = useRef(false);

  useEffect(() => {
    const sidebar = sidebarRef.current;
    const content = contentRef.current;
    if (!sidebar || !content) return;

    const syncScroll = (source: HTMLDivElement, target: HTMLDivElement) => {
      target.scrollTop = source.scrollTop;
    };

    const handleSidebarScroll = () => {
      syncScroll(sidebar, content);
    };

    const handleContentScroll = () => {
      syncScroll(content, sidebar);
    };

    sidebar.addEventListener('scroll', handleSidebarScroll);
    content.addEventListener('scroll', handleContentScroll);

    return () => {
      sidebar.removeEventListener('scroll', handleSidebarScroll);
      content.removeEventListener('scroll', handleContentScroll);
    };
  }, []);

  useEffect(() => {
    const content = horizontalScrollRef.current;
    if (!content) return;
    const scrollToPosition = () => {
      const remInPixels = parseFloat(
        getComputedStyle(document.documentElement).fontSize,
      );
      const scrollAmount = 7 * 9 * remInPixels;
      content.scrollTo({left: scrollAmount, behavior: 'smooth'});
    };

    const timer = setTimeout(scrollToPosition, 100);

    return () => clearTimeout(timer);
  }, [horizontalScrollRef]);

  const activePointerIdRef = useRef<number | null>(null);

  const handlePanStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('.event-item')) return;
    const container = horizontalScrollRef.current;
    if (!container) return;
    activePointerIdRef.current = e.pointerId;
    container.setPointerCapture(e.pointerId);
    isPanningRef.current = true;
    setIsPanning(true);
    panStartXRef.current = e.clientX;
    panScrollLeftRef.current = container.scrollLeft;
    container.classList.add('cursor-grabbing');
    e.preventDefault();
  };

  const handlePanMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const container = horizontalScrollRef.current;
    if (
      !isPanningRef.current ||
      activePointerIdRef.current === null ||
      e.pointerId !== activePointerIdRef.current ||
      !container
    ) {
      return;
    }
    const delta = e.clientX - panStartXRef.current;
    container.scrollLeft = panScrollLeftRef.current - delta;
    e.preventDefault();
  };

  const handlePanEnd = (e?: React.PointerEvent<HTMLDivElement>) => {
    const container = horizontalScrollRef.current;
    if (
      !isPanningRef.current ||
      (e && activePointerIdRef.current !== null && e.pointerId !== activePointerIdRef.current)
    ) {
      return;
    }
    isPanningRef.current = false;
    activePointerIdRef.current = null;
    setIsPanning(false);
    container?.classList.remove('cursor-grabbing');
    if (e && container && e.pointerId) {
      container.releasePointerCapture(e.pointerId);
    }
  };
  useEffect(() => {
    setData(data);
  }, [data]);
  return (
    <TimelineProvider>
      <DndProvider backend={HTML5Backend}>
        <div className="h-full max-h-full max-w-full flex overflow-hidden">
          <div className="w-80  grid grid-rows-[auto,1fr] h-full max-h-full overflow-hidden">
            <TimelineControl />
            <div
              ref={sidebarRef}
              className="h-full max-h-full"
            >
              {data.map((property: any, index: number) => (
                <div key={property.id}>
                  <div
                    className={`h-6 flex items-center border-b border-gray-400 justify-center ${index ? 'border-t' : ''} `}
                  >
                    <p className="text-xs font-bold text-ellipsis truncate ">
                      {property.name}
                    </p>
                  </div>
                  {/* Spacer to match the SectionHeader height on the timeline side */}
                  {/* <div className="h-6 max-h-6" /> */}
                  <div>
                    <TimelineSidebar data={property.rooms} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 min-w-0 h-full max-h-full overflow-hidden">
            <div
              ref={horizontalScrollRef}
              data-dragging={isDragging}
              data-panning={isPanning}
              data-horizontal-scroll
              onPointerDown={handlePanStart}
              onPointerMove={handlePanMove}
              onPointerUp={handlePanEnd}
              onPointerCancel={handlePanEnd}
              style={{touchAction: 'pan-x'}}
              className={`grid grid-rows-[auto,1fr] h-full max-h-full overflow-y-hidden overflow-x-scroll cursor-grab select-none data-[panning=true]:cursor-grabbing data-[dragging=true]:cursor-grabbing`}
            >
              <DateHeader />
              <div
                ref={contentRef}
                className="h-full max-h-full overflow-x-visible"
              >
                {data.map((property: any, index: number) => (
                  <div key={property.id}>
                    <SectionHeader className={`${index ? 'border-t' : ''}`} />
                    <Rows data={property.rooms} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <CustomDragLayer />
      </DndProvider>
    </TimelineProvider>
  );
};

export default MyTimeline;
