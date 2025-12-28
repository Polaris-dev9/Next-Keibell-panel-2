'use client';

import * as React from 'react';

import {Eye, EyeOff} from 'lucide-react';

import {Label} from '@/components/primitives/label';
import {cn} from '@/lib/utils';

const FloatingLabel = React.forwardRef<
  React.ElementRef<typeof Label>,
  React.ComponentPropsWithoutRef<typeof Label>
>(({className, ...props}, ref) => {
  return (
    <Label
      className={cn(
        'peer-focus:secondary peer-focus:dark:secondary absolute start-2 top-2 z-10 origin-[0] -translate-y-4 scale-75 transform bg-background px-2 text-sm text-gray-500 duration-300 peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:scale-100 peer-focus:top-2 peer-focus:-translate-y-4 peer-focus:scale-75  peer-focus:px-2 dark:bg-background rtl:peer-focus:left-auto rtl:peer-focus:translate-x-1/4 text-gray-700',
        className,
      )}
      ref={ref}
      {...props}
    />
  );
});
FloatingLabel.displayName = 'FloatingLabel';

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  lefticon?: React.ReactNode;
  righticon?: React.ReactNode;
  floatingLabel?: boolean;
  label?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({className, type, floatingLabel = false, ...props}, ref) => {
    const [inputType, setInputType] = React.useState(type);

    const togglePasswordVisibility = () => {
      setInputType(prevType => (prevType === 'password' ? 'text' : 'password'));
    };
    return (
      <div className="relative flex items-center w-full ">
        {props.lefticon && (
          <div className="absolute left-3 flex items-center h-full text-gray-700">
            {React.cloneElement(props.lefticon as React.ReactElement, {
              className: ``,
            })}
          </div>
        )}
        <input
          className={cn(
            'peer flex pl-8 h-10 w-full rounded-lg border border-gray-700 bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-700 focus-visible:outline-none  focus-visible:ring-ring  disabled:cursor-not-allowed disabled:opacity-50',
            `${props.lefticon ? 'pl-10' : ''}`,
            `${props.righticon ? 'pr-10' : ''}`,
            className,
          )}
          ref={ref}
          {...props}
          type={inputType}
        />
        {floatingLabel && (
          <FloatingLabel
            htmlFor={props.id}
            children={props?.label}
            className={cn(
              '',
              `${props.lefticon ? 'peer-placeholder-shown:left-9 peer-focus:left-2' : ''}`,
            )}
          />
        )}
        {type === 'password' && (
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-3 flex items-center justify-center h-full"
          >
            {inputType === 'password' ? (
              <Eye className="w-4 h-4" />
            ) : (
              <EyeOff className="w-4 h-4" />
            )}
          </button>
        )}
        {props.righticon && (
          <div
            className={`absolute right-3 flex items-center h-full text-gray-700`}
          >
            {props.righticon}
          </div>
        )}
      </div>
    );
  },
);
Input.displayName = 'Input';

export {Input};
