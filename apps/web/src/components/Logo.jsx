
import React from 'react';
import HexagonalLogo from './HexagonalLogo.jsx';

const Logo = ({ className = '', size = 'md' }) => {
  return (
    <div className={`relative group flex items-center justify-center ${className}`}>
      <HexagonalLogo size={size} className="transition-transform duration-500 group-hover:scale-105" />
    </div>
  );
};

export default Logo;
