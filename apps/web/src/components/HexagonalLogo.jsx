
import React from 'react';

const HexagonalLogo = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
    xl: 'w-48 h-48'
  };

  return (
    <div className={`relative flex items-center justify-center ${sizeClasses[size]} ${className}`}>
      <svg 
        viewBox="0 0 100 100" 
        className="w-full h-full text-black"
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Hexagon Border */}
        <polygon 
          points="50,2 98,25 98,75 50,98 2,75 2,25" 
          stroke="currentColor" 
          strokeWidth="2" 
          fill="transparent"
        />
        <polygon 
          points="50,6 94,27 94,73 50,94 6,73 6,27" 
          stroke="currentColor" 
          strokeWidth="0.5" 
          fill="transparent"
        />

        {/* Curved Text Paths */}
        <defs>
          <path id="topCurve" d="M 15 50 A 35 35 0 0 1 85 50" />
          <path id="bottomCurve" d="M 15 50 A 35 35 0 0 0 85 50" />
        </defs>

        {/* Top Text */}
        <text fontSize="8" fontWeight="bold" fill="currentColor" letterSpacing="1">
          <textPath href="#topCurve" startOffset="50%" textAnchor="middle">
            THE MOMO-LICIOUS
          </textPath>
        </text>

        {/* Bottom Text */}
        <text fontSize="5" fontWeight="500" fill="currentColor" letterSpacing="0.5">
          <textPath href="#bottomCurve" startOffset="50%" textAnchor="middle">
            A UNIT OF HIGH ON FOOD
          </textPath>
        </text>

        {/* Decorative Dots */}
        <circle cx="12" cy="50" r="1.5" fill="currentColor" />
        <circle cx="88" cy="50" r="1.5" fill="currentColor" />

        {/* Momo/Dumpling Silhouette */}
        <g transform="translate(35, 35) scale(1.2)">
          <path 
            d="M12.5 2C8.5 2 4.5 6 4.5 11C4.5 15.5 8 20 12.5 20C17 20 20.5 15.5 20.5 11C20.5 6 16.5 2 12.5 2Z" 
            fill="currentColor"
          />
          <path d="M12.5 2V6" stroke="white" strokeWidth="1" />
          <path d="M9 3.5L10.5 6.5" stroke="white" strokeWidth="1" />
          <path d="M16 3.5L14.5 6.5" stroke="white" strokeWidth="1" />
          <path d="M4.5 11H20.5" stroke="white" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
};

export default HexagonalLogo;
