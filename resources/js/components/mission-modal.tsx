import React from 'react';
import { cn } from '@/lib/utils'; // optional: classnames helper if you're using one
import Images from '@/themes';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: React.ReactNode;
  type?: 'info' | 'warning' | 'success' | 'danger' | 'form' | 'custom';
  children?: React.ReactNode;
  actions?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  icon?: string; // URL to the icon image
}

const MissionModal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  type = 'info',
  children,
  actions,
  size = 'md',
  icon = '',
}) => {
  if (!isOpen) return null;

  const sizeClasses = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-3xl',
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-999 px-4">
      <div className={cn('bg-white rounded-xl shadow-lg lg:w-[800px] md:w-[550px] w-[250px]', 'p-1 relative')}>
        <div className='w-full flex flex-col items-center mt-4'>
          <img src={icon} width='100' className='mb-4' />
           {title && (
              <h2 className="w-full text-center text-[24px] font-semibold text-gray-800 mb-2">{title}</h2>
           )}
          {description && <p className="text-center text-sm text-gray-500 mb-4">{description}</p>}
        </div>


        {/* Main content */}
        <div className='px-6 py-4'>{children}</div>

        {/* Footer buttons */}
        {actions && (
          <div className="mt-4 mb-4 w-full flex justify-between px-6">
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

export default MissionModal;
