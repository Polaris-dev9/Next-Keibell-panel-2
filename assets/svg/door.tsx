import React from 'react';

function Door(props: React.SVGProps<SVGSVGElement>) {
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
        d="M12.3334 14.2784C12.3334 13.542 12.3334 2.94503 12.3334 2.94503C12.3334 2.20865 11.7364 1.61169 11 1.61169H4.83333C4.09695 1.61169 3.5 2.20865 3.5 2.94503V14.2784"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.58301 3.77832L9.58301 12.8151"
        stroke="currentColor"
        strokeWidth="1.33"
        strokeLinecap="round"
      />
      <path
        d="M8.08301 7.77832H7.33301"
        stroke="currentColor"
        strokeWidth="1.33"
        strokeLinecap="round"
      />
      <path
        d="M4.33331 1.77838L9.58337 3.77838"
        stroke="currentColor"
        strokeWidth="1.33"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default Door;
