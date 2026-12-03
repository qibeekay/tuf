import React from 'react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'inverse' | 'danger'
type Size = 'sm' | 'md' | 'lg'

export function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  const variants: Record<Variant, string> = {
    primary: 'bg-brand text-white hover:bg-brand-600 shadow-1',
    secondary: 'bg-white text-navy ring-1 ring-inset ring-line-strong hover:bg-sand-50 hover:ring-navy/30',
    ghost: 'text-brand hover:bg-brand-50',
    inverse: 'bg-white text-navy hover:bg-sand-50',
    danger: 'bg-danger text-white hover:brightness-95',
  }
  const sizes: Record<Size, string> = {
    sm: 'min-h-9 px-4 text-sm',
    md: 'min-h-11 px-5 text-[0.9375rem]',
    lg: 'min-h-12 px-7 text-base',
  }
  return (
    <button
      {...rest}
      className={`group inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-[background-color,color,transform,box-shadow,border-color] duration-250 ease-tuf hover:-translate-y-[1.5px] active:translate-y-0 active:scale-[0.98] motion-reduce:transform-none disabled:pointer-events-none disabled:opacity-50 [&_.tuf-arrow]:transition-transform [&_.tuf-arrow]:duration-300 [&_.tuf-arrow]:ease-tuf hover:[&_.tuf-arrow]:translate-x-1 ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  )
}
