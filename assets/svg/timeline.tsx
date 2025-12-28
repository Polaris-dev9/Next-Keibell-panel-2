import React from 'react';

function TimelineIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      {...props}
    >
      <path
        d="M10.8 4.79995L7.2 4.79995C6.53726 4.79995 6 5.33721 6 5.99995C6 6.66269 6.53726 7.19995 7.2 7.19995L10.8 7.19995C11.4627 7.19995 12 6.66269 12 5.99995C12 5.33721 11.4627 4.79995 10.8 4.79995Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.4 10.8L3.60002 10.8C2.93728 10.8 2.40002 11.3372 2.40002 12C2.40002 12.6627 2.93728 13.2 3.60002 13.2L20.4 13.2C21.0628 13.2 21.6 12.6627 21.6 12C21.6 11.3372 21.0628 10.8 20.4 10.8Z"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.7999 16.7999L8.39995 16.8C7.73721 16.8 7.19995 17.3372 7.19995 18C7.19995 18.6627 7.73721 19.2 8.39995 19.2L16.8 19.2C17.4627 19.2 18 18.6627 18 18C18 17.3372 17.4627 16.7999 16.7999 16.7999Z"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default TimelineIcon;
