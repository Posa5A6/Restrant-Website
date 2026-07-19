import { ArrowRight } from 'lucide-react';

const Button = ({
  children,
  href,
  to,
  onClick,
  variant = 'primary',
  showArrow = false,
  className = '',
  type = 'button',
}) => {
  const variantClass = {
    primary: 'btn-luxury btn-luxury--charcoal',
    secondary: 'btn-luxury btn-luxury--charcoal',
    outlineLight: 'btn-luxury btn-luxury--white',
    solidLight: 'btn-luxury btn-luxury--charcoal',
    text: 'text-[#1A1A1A] border-b border-[#C9A227] pb-1 px-0 hover:text-[#C9A227]',
  };

  const classes = `inline-flex items-center justify-center gap-2 ${variantClass[variant] || variantClass.primary} ${className}`;

  const content = (
    <>
      {children}
      {showArrow && <ArrowRight size={14} strokeWidth={1.5} />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  if (to) {
    return (
      <a href={to} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
};

export default Button;