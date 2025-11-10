
import React from 'react';

interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

const Icon: React.FC<IconProps> = ({ name, className, size = 24 }) => {
  return (
    <i data-lucide={name} className={className} style={{ width: size, height: size }} />
  );
};

export default Icon;
