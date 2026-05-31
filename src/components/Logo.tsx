import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Logo: React.FC<LogoProps> = ({ 
  className = '', 
  showText = true,
  size = 'md'
}) => {
  const sizes = {
    sm: { icon: 28, text: 'text-lg' },
    md: { icon: 36, text: 'text-xl' },
    lg: { icon: 48, text: 'text-2xl' },
    xl: { icon: 64, text: 'text-3xl' }
  };
  const { icon, text } = sizes[size];

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Dot left */}
        <circle cx="6" cy="28" r="4" fill="#4F46E5" />
        {/* Organic n-like shape */}
        <path
          d="M12 48 
             C12 48, 10 20, 22 20 
             C28 20, 30 26, 30 32
             C30 38, 28 44, 30 48
             C32 52, 38 54, 42 48
             C46 42, 44 30, 40 26
             C36 22, 32 20, 28 24
             C24 28, 26 38, 24 44
             C22 50, 18 54, 14 52
             C12 51, 12 48, 12 48Z"
          fill="#4F46E5"
        />
        {/* Inner droplet cutout */}
        <path
          d="M34 36
             C34 32, 36 28, 38 28
             C40 28, 42 32, 42 36
             C42 42, 38 46, 36 44
             C34 42, 34 38, 34 36Z"
          fill="#1e1e1e"
        />
        {/* Upper swoosh */}
        <path
          d="M22 18
             C28 8, 42 4, 50 12
             C56 18, 52 28, 46 26
             C42 24, 44 18, 40 16
             C36 14, 30 16, 26 22
             C24 26, 22 22, 22 18Z"
          fill="#4F46E5"
        />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`${text} font-bold text-white tracking-tight`}>
            nyzio
          </span>
          {size !== 'sm' && (
            <span className="text-[10px] text-[#6b7280] font-medium tracking-widest uppercase">
              Tech
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default Logo;
