import React from 'react';

export interface PopoverSlotProps {
  children: React.ReactNode;
  className?: string;
}

export const PopoverHeader: React.FC<PopoverSlotProps> = ({
  children,
  className = '',
}) => <div className={`uxu-popover__header ${className}`.trim()}>{children}</div>;

export const PopoverTitle: React.FC<PopoverSlotProps> = ({
  children,
  className = '',
}) => <h3 className={`uxu-popover__title ${className}`.trim()}>{children}</h3>;

export const PopoverDescription: React.FC<PopoverSlotProps> = ({
  children,
  className = '',
}) => <p className={`uxu-popover__subtitle ${className}`.trim()}>{children}</p>;

export const PopoverBody: React.FC<PopoverSlotProps> = ({
  children,
  className = '',
}) => <div className={`uxu-popover__body ${className}`.trim()}>{children}</div>;

export const PopoverFooter: React.FC<PopoverSlotProps> = ({
  children,
  className = '',
}) => <div className={`uxu-popover__footer ${className}`.trim()}>{children}</div>;

export interface PopoverActionProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'primary' | 'danger';
}

export const PopoverAction: React.FC<PopoverActionProps> = ({
  variant = 'default',
  className = '',
  type = 'button',
  ...rest
}) => (
  <button
    type={type}
    className={`uxu-popover__action uxu-popover__action--${variant} ${className}`.trim()}
    {...rest}
  />
);
