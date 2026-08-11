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
  sm: 'px-5 py-2.5 text-[11px] tracking-widest min-h-[40px]',
  md: 'px-7 py-3.5 text-xs tracking-widest min-h-[44px]',
  lg: 'px-9 py-4 text-xs md:text-sm tracking-wider min-h-[48px]',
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
    primary: 'bg-[#C5A059] text-black font-bold border border-[#C5A059] shadow-xl shadow-[#C5A059]/20 [@media(hover:hover)]:hover:bg-white [@media(hover:hover)]:hover:text-black [@media(hover:hover)]:hover:border-white',
    outline: 'bg-white/10 text-white font-bold border border-white/20 backdrop-blur-xl [@media(hover:hover)]:hover:bg-[#C5A059]/20 [@media(hover:hover)]:hover:border-[#C5A059] [@media(hover:hover)]:hover:text-[#C5A059]',
    ghost:   'bg-transparent text-white font-semibold border border-transparent [@media(hover:hover)]:hover:text-[#C5A059] [@media(hover:hover)]:hover:bg-white/10',
    danger:  'bg-red-600 text-white font-bold border border-red-500 shadow-md [@media(hover:hover)]:hover:bg-red-700',
  }[variant]

  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center gap-2.5 rounded-full font-headline uppercase transition-[color,background-color,border-color,box-shadow,transform] duration-160 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none',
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
