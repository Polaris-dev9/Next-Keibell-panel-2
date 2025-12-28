import React from 'react';

function FileText(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      {...props}
    >
      <path
        d="M11.6666 1.66669H4.99998C4.55795 1.66669 4.13403 1.84228 3.82147 2.15484C3.50891 2.4674 3.33331 2.89133 3.33331 3.33335V16.6667C3.33331 17.1087 3.50891 17.5326 3.82147 17.8452C4.13403 18.1578 4.55795 18.3334 4.99998 18.3334H15C15.442 18.3334 15.8659 18.1578 16.1785 17.8452C16.4911 17.5326 16.6666 17.1087 16.6666 16.6667V6.66669L11.6666 1.66669Z"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M11.6667 1.66669V6.66669H16.6667"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M13.3334 10.8333H6.66669"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M13.3334 14.1667H6.66669"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M8.33335 7.5H7.50002H6.66669"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export default FileText;
