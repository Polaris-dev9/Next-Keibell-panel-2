import React, {forwardRef, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';

import IsLocked from '@/components/primitives/is-locked-icon';
import useCommonStore from '@/lib/client-only/stores/common';

interface ReservationProps {
  duration: number;
  isDragging: boolean;
  item: any; // Reemplazar 'any' con el tipo correcto de tu item
  isLocked: boolean;
}

const Reservation = forwardRef<HTMLDivElement, ReservationProps>(
  ({duration, isDragging, item, isLocked}, ref) => {
    const {openSheet} = useCommonStore();
    const mainCustomer = item?.reservation_customers?.find(
      (customer: any) => customer?.customer_is_main,
    );

    const customerName = mainCustomer?.customer?.profile?.name || 'Sin nombre';

    const width = duration === 1 ? '6.5rem' : `${duration * 7 - 7.5}rem`;
    const roomId = item?.room_id || 0;

    const localRef = useRef<HTMLDivElement | null>(null);
    const [pinPos, setPinPos] = useState<{top: number; left: number; height: number; available: number; overlap: number}>({
      top: 0,
      left: 0,
      height: 0,
      available: 0,
      overlap: 0,
    });
    const [showPinned, setShowPinned] = useState(false);
    const [showHover, setShowHover] = useState(false);
    const [hoverPos, setHoverPos] = useState<{top: number; left: number}>({top: 0, left: 0});
    const baseTextRef = useRef<HTMLDivElement | null>(null);
    const pinnedTextRef = useRef<HTMLDivElement | null>(null);

    const cardRef = (node: HTMLDivElement | null) => {
      localRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }
    };

    useEffect(() => {
      const updatePin = () => {
        const cardEl = localRef.current;
        const sidebarEl = document.querySelector('[data-timeline-sidebar]');
        if (!cardEl || !sidebarEl) return;
        const cardRect = cardEl.getBoundingClientRect();
        const sidebarRect = sidebarEl.getBoundingClientRect();
        const sidebarRight = sidebarRect.right;
        const overlap = Math.max(0, sidebarRight - cardRect.left);
        const available = Math.max(0, cardRect.right - sidebarRight);

        const isOverlappingSidebar =
          cardRect.left < sidebarRight && cardRect.right > sidebarRight;
        const isFullyLeft = cardRect.right <= sidebarRight;

        setShowPinned(isOverlappingSidebar && !isFullyLeft);
        if (isOverlappingSidebar) {
          setPinPos({
            top: cardRect.top,
            left: sidebarRight,
            height: cardRect.height,
            available,
            overlap,
          });
        } else {
          setPinPos(prev => ({...prev, available, overlap: 0}));
        }
      };

      const scrollEl = document.querySelector('[data-horizontal-scroll]');
      updatePin();
      scrollEl?.addEventListener('scroll', updatePin, {passive: true});
      window.addEventListener('scroll', updatePin, {passive: true});
      window.addEventListener('resize', updatePin, {passive: true});

      return () => {
        scrollEl?.removeEventListener('scroll', updatePin);
        window.removeEventListener('scroll', updatePin);
        window.removeEventListener('resize', updatePin);
      };
    }, []);
    
    const hoverCard =
      showHover && hoverPos
        ? createPortal(
            <div
              className="pointer-events-none fixed min-w-[14rem] max-w-[18rem] rounded-lg border bg-white p-3 shadow-lg z-[10000]"
              style={{top: hoverPos.top, left: hoverPos.left}}
            >
              <p className="text-sm font-bold text-primary-dark">{customerName}</p>
              <p className="text-xs text-gray-600 mt-1">
                {item?.agency || 'N/A'} - {item?.number || '84454216'}
              </p>
            </div>,
            document.body,
          )
        : null;

    return (
      <div
        ref={cardRef}
        onClick={() => {
          openSheet({
            variant: 'reservationRoom',
            data: {
              reservation: item,
              mainCustomer,
            },
          });
        }}
        className={`event-item group relative z-[999] mt-3 left-0 h-12 self-center overflow-hidden
          ${isDragging ? 'opacity-30 cursor-grabbing' : isLocked ? 'cursor-default' : 'cursor-grab'}
          ${isLocked ? (roomId % 7 == 0 ? 'opacity-50' : '') : ''} 
        `}
        style={{
          width,
          maxWidth: width,
          clipPath: pinPos.overlap > 0 ? `inset(0 0 0 ${pinPos.overlap}px)` : undefined,
        }}
        onMouseEnter={() => {
          const cardEl = localRef.current;
          const textEl = showPinned ? pinnedTextRef.current : baseTextRef.current;
          const rect = textEl?.getBoundingClientRect() || cardEl?.getBoundingClientRect();
          if (rect) setHoverPos({top: rect.bottom + 6, left: rect.left});
          setShowHover(true);
        }}
        onMouseLeave={() => setShowHover(false)}
      >
        {/* clipped content box */}
        <div
          className={`absolute inset-0 bg-white border text-primary-dark rounded-md p-2 overflow-hidden ${
            isLocked ? 'border-primary' : roomId % 4 != 0 ? 'border-[#F8B900]' : 'border-[#E75340]'
          }`}
          style={{
            clipPath: pinPos.overlap > 0 ? `inset(0 0 0 ${pinPos.overlap}px)` : undefined,
            boxShadow: pinPos.overlap > 0 ? 'none' : undefined,
          }}
        >
          <div className="flex gap-2 event-item relative overflow-hidden h-full">
            {/* Base label inside card (render only when not pinned) */}
            <div
              className="flex gap-1 flex-shrink-0 bg-white pr-2 overflow-hidden h-full items-center"
              style={{
                maxWidth: pinPos.available ? `${pinPos.available}px` : '12rem',
                width: pinPos.available ? `${pinPos.available}px` : 'auto',
                visibility: showPinned ? 'hidden' : 'visible',
              }}
            >
              <div className="flex items-center gap-1 min-w-0 overflow-hidden" ref={baseTextRef}>
                <IsLocked
                  isLocked={isLocked}
                  className={'text-primary-dark event-item flex-shrink-0 w-5 h-5'}
                />
                <div
                  className={`w-2 h-2 ${isLocked ? 'bg-secondary-teal' : roomId % 4 != 0 ? 'bg-[#F8B900]' : 'bg-[#E75340]'} rounded-full mt-1 event-item flex-shrink-0`}
                />
                <div
                  className="overflow-hidden"
                  style={{maxWidth: pinPos.available ? `${Math.max(pinPos.available - 32, 0)}px` : '10rem'}}
                >
                  <p className="text-sm font-bold text-primary-dark event-item whitespace-nowrap overflow-hidden text-ellipsis">
                    {customerName}
                  </p>
                  <p className="text-xs font-regular text-gray-500 event-item whitespace-nowrap overflow-hidden text-ellipsis">
                    {item?.agency || 'N/A'} - {item?.number || '84454216'}
                  </p>
                </div>
              </div>
            </div>
            {/* Spacer to maintain reservation block width */}
            <div className="event-item flex-1 min-w-0" />
          </div>
        </div>
        {hoverCard}

        {/* Pinned label overlay when crossing the sidebar */}
        {showPinned && pinPos.available > 0 && (
          <div
            className="pointer-events-none fixed z-[1200] bg-white rounded-md px-2 py-1 overflow-hidden"
            style={{
              top: pinPos.top,
              left: pinPos.left,
              height: `calc(${pinPos.height}px - 8px)`,
              marginTop: '4px',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              maxWidth: `${pinPos.available}px`,
              width: `${pinPos.available}px`,
            }}
          >
            <div className="flex items-center gap-1 min-w-0 overflow-hidden" ref={pinnedTextRef}>
              <IsLocked
                isLocked={isLocked}
                className={'text-primary-dark event-item flex-shrink-0 w-5 h-5'}
              />
              <div
                className={`w-2 h-2 ${isLocked ? 'bg-secondary-teal' : roomId % 4 != 0 ? 'bg-[#F8B900]' : 'bg-[#E75340]'} rounded-full mt-1 event-item flex-shrink-0`}
              />
              <div
                className="overflow-hidden"
                style={{maxWidth: `${Math.max(pinPos.available - 32, 0)}px`}}
              >
                <p className="text-sm font-bold text-primary-dark event-item whitespace-nowrap overflow-hidden text-ellipsis">
                  {customerName}
                </p>
                <p className="text-xs font-regular text-gray-500 event-item whitespace-nowrap overflow-hidden text-ellipsis">
                  {item?.agency || 'N/A'} - {item?.number || '84454216'}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  },
);

Reservation.displayName = 'Reservation';

export default Reservation;
