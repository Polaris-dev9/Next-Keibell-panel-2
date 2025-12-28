import React from 'react';

function UserCircle(props: React.SVGProps<SVGSVGElement>) {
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
        d="M11.85 10.5C13.0926 10.5 14.1 9.49264 14.1 8.25C14.1 7.00736 13.0926 6 11.85 6C10.6073 6 9.59998 7.00736 9.59998 8.25C9.59998 9.49264 10.6073 10.5 11.85 10.5Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="11.82"
        cy="11.82"
        r="10.62"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M16.2 16.5V15.25C16.2 14.587 15.9629 13.9511 15.5409 13.4822C15.119 13.0134 14.5467 12.75 13.95 12.75H9.44995C8.85321 12.75 8.28092 13.0134 7.85896 13.4822C7.437 13.9511 7.19995 14.587 7.19995 15.25V16.5"
        stroke="currentColor"
        strokeWidth="1.33333"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default UserCircle;
