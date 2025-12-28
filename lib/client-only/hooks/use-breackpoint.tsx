import {useEffect, useState} from 'react';

const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1368,
  '2xl': 1536,
};

const getBreakpoint = (width: number) => {
  if (width >= breakpoints['2xl']) return '2xl';
  if (width >= breakpoints.xl) return 'xl';
  if (width >= breakpoints.lg) return 'lg';
  if (width >= breakpoints.md) return 'md';
  if (width >= breakpoints.sm) return 'sm';
  return 'default';
};

const useBreakpoint = () => {
  const [breakpoint, setBreakpoint] = useState('default');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleResize = () => {
        setBreakpoint(getBreakpoint(window.innerWidth));
      };

      handleResize(); // Set the initial breakpoint
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
    }
  }, []);

  return breakpoint;
};

export default useBreakpoint;
