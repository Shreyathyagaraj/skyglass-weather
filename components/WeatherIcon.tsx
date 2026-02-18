
import React from 'react';

interface WeatherIconProps {
  url: string;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ url, alt, size = 'md' }) => {
  const sizeMap = {
    sm: 'w-10 h-10',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
    xl: 'w-32 h-32'
  };

  return (
    <div className={`relative ${sizeMap[size]} flex items-center justify-center`}>
      <img 
        src={url} 
        alt={alt} 
        className="w-full h-full object-contain filter drop-shadow-lg"
      />
      <div className="absolute inset-0 bg-white/10 blur-xl -z-10 rounded-full"></div>
    </div>
  );
};
