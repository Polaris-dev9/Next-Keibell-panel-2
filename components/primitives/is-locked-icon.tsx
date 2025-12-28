import React from 'react';

import {GripVertical, Lock} from 'lucide-react';

interface IsLockedProps {
  isLocked: boolean;
  className?: string;
}

const IsLocked: React.FC<IsLockedProps> = ({isLocked, className = ''}) => {
  return isLocked ? (
    <Lock className={className} />
  ) : (
    <GripVertical className={className} />
  );
};

export default IsLocked;
