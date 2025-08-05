import React from 'react';
import { cn } from '@/lib/utils'; // optional: classnames helper if you're using one
import Images from '@/themes';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  type?: 'info' | 'warning' | 'success' | 'danger' | 'form' | 'custom';
  children?: React.ReactNode;
  actions?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

const LogOutModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  type = 'info',
  children,
  actions,
  size = 'md',
}) => {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-3xl',
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-99 px-4">
      <div className={cn('bg-white rounded-xl shadow-lg w-[454px]', sizeClasses[size], 'p-4 relative')}>
        <div className='w-full flex flex-col items-center mt-4'>
          <img src={Images.logout} width='50' className='mb-6' />
           {title && (
              <h2 className="w-[80%] text-center text-[28px] font-semibold text-gray-800 mb-2">{title}</h2>
           )}
          {description && <p className="w-[80%] text-center text-[16px] font-normal mb-4">{description}</p>}
        </div>
       

        {/* Main content */}
        <div>{children}</div>

        {/* Footer buttons */}
        {actions && (
          <div className="mt-4 mb-4 w-full flex justify-between px-4">
            {actions}
          </div>
        )}

        {/* Close button (top-right) */}
        {/* <button onClick={onClose} className="absolute right-4 top-4 text-gray-400 hover:text-black text-xl">
          &times;
        </button> */}
      </div>
    </div>
  );
};

export default LogOutModal;
