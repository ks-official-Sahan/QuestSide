import { cn } from '@/lib/utils'
import { type ElementType, type ComponentPropsWithoutRef } from 'react'

type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'danger'
type ButtonSize    = 'sm' | 'md' | 'lg'

interface BaseButtonProps {
  variant?:   ButtonVariant
  size?:      ButtonSize
  className?: string
  loading?:   boolean
}

export type ButtonProps<T extends ElementType = 'button'> = BaseButtonProps & {
  as?: T
} & Omit<ComponentPropsWithoutRef<T>, keyof BaseButtonProps | 'as'>

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-5 py-2.5 text-[11px] tracking-widest',
  md: 'px-7 py-3.5 text-xs tracking-widest',
  lg: 'px-9 py-4 text-xs md:text-sm tracking-wider',
}

export function Button<T extends ElementType = 'button'>({
  as,
  variant = 'primary',
  size = 'md',
  className = '',
  loading = false,
  children,
  ...props
}: ButtonProps<T>) {
  const Component = as || 'button'
  
  const typeProps = Component === 'button' && !('type' in props) ? { type: 'button' as const } : {}
  const buttonProps = props as ComponentPropsWithoutRef<'button'>
  const disabledProps = Component === 'button' ? { disabled: buttonProps.disabled || loading } : {}

  const variantStyles = {
    primary: 'bg-[#C5A059] text-black font-bold hover:bg-white hover:text-black border border-[#C5A059] shadow-xl shadow-[#C5A059]/20',
    outline: 'bg-white/10 text-white font-bold hover:bg-[#C5A059]/20 hover:border-[#C5A059] border border-white/20 backdrop-blur-xl',
    ghost:   'bg-transparent text-white font-semibold hover:text-[#C5A059] hover:bg-white/10 border border-transparent',
    danger:  'bg-red-600 text-white font-bold hover:bg-red-700 border border-red-500 shadow-md',
  }[variant]

  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-full font-headline uppercase transition-all duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none',
        variantStyles,
        sizeClasses[size],
        className
      )}
      {...typeProps}
      {...disabledProps}
      {...props}
    >
      {loading ? <span className="animate-spin text-sm">⟳</span> : children}
    </Component>
  )
}
