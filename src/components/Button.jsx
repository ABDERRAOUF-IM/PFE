import React from 'react';

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick, 
  href,
  ...props 
}) => {
  const baseStyles = "px-6 py-2.5 rounded-xl font-bold transition-all active:scale-95 flex items-center justify-center gap-2";
  
  const variants = {
    primary: "bg-primary text-background-dark shadow-[0_4px_14px_rgba(25,230,94,0.39)] hover:bg-primary-hover",
    secondary: "border-2 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-primary",
    outline: "border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-primary hover:border-primary",
    ghost: "text-slate-600 dark:text-slate-300 hover:text-primary",
  };

  const combinedClasses = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={combinedClasses} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={combinedClasses} {...props}>
      {children}
    </button>
  );
};

export default Button;
