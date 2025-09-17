import React from 'react'

const Card = ({ children, className = '', variant = 'default', header, footer }) => {
  const baseClasses = 'bg-surface rounded-lg shadow-card border border-muted/20'
  
  const variantClasses = {
    default: '',
    withHeader: 'overflow-hidden',
    withFooter: 'overflow-hidden'
  }

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {header && (
        <div className="px-6 py-4 border-b border-muted/20 bg-background/50">
          {header}
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
      {footer && (
        <div className="px-6 py-4 border-t border-muted/20 bg-background/50">
          {footer}
        </div>
      )}
    </div>
  )
}

export default Card