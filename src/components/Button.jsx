import { forwardRef } from 'react'

const Button = forwardRef(function Button({ children, variant = 'primary', size = 'md', className = '', onClick, type = 'button', href, ...props }, ref) {
  const sizes = {
    sm: 'px-5 py-2 text-sm',
    md: 'px-8 py-3 text-base',
    lg: 'px-10 py-4 text-lg',
  }

  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    orange: 'btn-orange',
    ghost: 'border border-white/20 text-white hover:bg-white/10 font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 active:scale-95',
  }

  const base = `inline-flex items-center justify-center gap-2 font-bold rounded-full transition-all duration-300 cursor-pointer ${sizes[size]} ${variants[variant]} ${className}`

  if (href) {
    return (
      <a ref={ref} href={href} className={base} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button ref={ref} type={type} onClick={onClick} className={base} {...props}>
      {children}
    </button>
  )
})

export default Button
