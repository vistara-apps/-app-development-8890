import React from 'react'

const Button = ({ children, variant = 'default', size = 'default', className = '', onClick, disabled, ...props }) => {
  const variants = {
    default: 'bg-primary hover:bg-primary/90 text-white border-transparent',
    secondary: 'bg-background hover:bg-muted/10 text-text border-muted/30',
    destructive: 'bg-destructive hover:bg-destructive/90 text-white border-transparent',
    outline: 'bg-transparent hover:bg-muted/10 text-text border-muted/30',
    ghost: 'bg-transparent hover:bg-muted/10 text-text border-transparent'
  }

  const sizes = {
    default: 'h-10 px-4 py-2',
    sm: 'h-9 px-3 text-sm',
    lg: 'h-11 px-8',
    icon: 'h-10 w-10'
  }

  return (
    <button
      className={`inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors border ${variants[variant]} ${sizes[size]} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button