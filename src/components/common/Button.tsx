import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'glass';
  onClick?: () => void;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick,
  className = ''
}) => {
  const getVariantStyles = () => {
    switch(variant) {
      case 'primary': return { backgroundColor: '#6366f1', color: 'white', boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.3)' };
      case 'secondary': return { backgroundColor: '#ec4899', color: 'white', boxShadow: '0 10px 15px -3px rgba(236, 72, 153, 0.3)' };
      case 'glass': return { background: 'rgba(255, 255, 255, 0.05)', border: '1px solid rgba(255, 255, 255, 0.1)', color: 'white' };
    }
  };

  return (
    <button 
      style={{
        padding: '12px 32px',
        borderRadius: '9999px',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        border: 'none',
        ...getVariantStyles()
      }}
      onClick={onClick}
      className={`btn-${variant} ${className}`}
      onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
      onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
    >
      {children}
    </button>
  );
};

export default Button;
