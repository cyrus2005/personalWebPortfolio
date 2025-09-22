
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: 'button' | 'submit';
}

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '',
  onClick,
  href,
  type = 'button'
}: ButtonProps) {
  const baseClasses = 'font-semibold rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap inline-flex items-center justify-center';
  
  const variants = {
    primary: 'bg-red-800 text-white hover:bg-red-900 shadow-lg hover:shadow-xl',
    secondary: 'bg-white text-red-800 border-2 border-red-800 hover:bg-red-800 hover:text-white',
    outline: 'border-2 border-white text-white hover:bg-white hover:text-red-800'
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
