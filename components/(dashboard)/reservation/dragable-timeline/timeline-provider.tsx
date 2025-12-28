import React from 'react';

import {useRouter} from 'next/navigation';
import {usePathname} from 'next/navigation';

import moment from 'moment';

import useTimelineStore from './store';

function TimelineProvider({children}: {children: React.ReactNode}) {
  const router = useRouter();
  const pathname = usePathname();
  const {setDays, startDateTime, endDateTime} = useTimelineStore();

  React.useEffect(() => {
    const redirectPath =
      pathname +
      '?reservation_start_date=' +
      moment.unix(startDateTime).format('YYYY-MM-DD') +
      '&reservation_end_date=' +
      moment.unix(startDateTime).add(30, 'days').format('YYYY-MM-DD');
    setDays();

    router.replace(redirectPath);
  }, [startDateTime]);

  React.useEffect(() => {
    const redirectPath =
      pathname +
      '?reservation_start_date=' +
      moment.unix(endDateTime).subtract(30, 'days').format('YYYY-MM-DD') +
      '&reservation_end_date=' +
      moment.unix(endDateTime).format('YYYY-MM-DD');
    setDays();

    router.replace(redirectPath);
  }, [endDateTime]);

  return children;
}

export default TimelineProvider;
