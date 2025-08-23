import React from 'react';
import  GlassSurface  from '@/components/ui/glass-surface';

export const Button = ({ 
  text = "Button", 
  variant = 'white', 
  className = '', 
  onClick,
  type = 'button',
  ...props 
}) => {
  const baseClasses = 'px-5 py-2 font-medium rounded-full transition-all duration-300 ease-in-out cursor-pointer animate-elastic-scale transform-gpu';
  
  const variantClasses = {
    transparent: 'bg-transparent text-gray-800 hover:text-white',
    white: 'bg-white text-gray-800 hover:text-white',
    glass: 'bg-transparent text-white hover:text-white'
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  // Glass variant wraps button in GlassSurface
  if (variant === 'glass') {
    return (
      <GlassSurface
        width="auto"
        height="auto"
        borderRadius={50}
        borderWidth={0.2}
        brightness={60}
        opacity={0.8}
        blur={15}
        saturation={1.2}
        enableGlassEffect={true}
        className="inline-block"
      >
        <button
          type={type}
          className={combinedClasses}
          onClick={onClick}
          {...props}
        >
          {text}
        </button>
      </GlassSurface>
    );
  }

  return (
    <button
      type={type}
      className={combinedClasses}
      onClick={onClick}
      {...props}
    >
      {text}
    </button>
  );
};
