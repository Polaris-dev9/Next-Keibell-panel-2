import React from 'react';

function Leaf(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <path
        d="M13.4933 8.15998C14.2439 7.40942 14.6655 6.39144 14.6655 5.32998C14.6655 4.26853 14.2439 3.25055 13.4933 2.49998C12.7428 1.74942 11.7248 1.32776 10.6633 1.32776C9.60186 1.32776 8.58388 1.74942 7.83331 2.49998L3.33331 6.99998V12.6667H8.99998L13.4933 8.15998Z"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.6666 5.33331L1.33331 14.6666"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.6667 10H6"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default Leaf;
