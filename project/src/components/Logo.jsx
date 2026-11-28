import { Building2 } from 'lucide-react'
import { classNames } from '../utils/helpers'

export default function Logo({ size = 'md', variant = 'dark', showText = true, className }) {
  const sizes = {
    sm: { icon: 'h-7 w-7', text: 'text-lg' },
    md: { icon: 'h-9 w-9', text: 'text-xl' },
    lg: { icon: 'h-12 w-12', text: 'text-2xl' },
    xl: { icon: 'h-16 w-16', text: 'text-4xl' },
  }
  const s = sizes[size] || sizes.md
  const textColor = variant === 'light' ? 'text-white' : 'text-navy-900'
  return (
    <div className={classNames('flex items-center gap-2.5', className)}>
      <div className="relative grid place-items-center rounded-lg bg-gradient-to-br from-navy-700 to-navy-900 shadow-sm">
        <Building2 className={classNames(s.icon, 'text-teal-400')} strokeWidth={2.2} />
        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-teal-400 ring-2 ring-white" />
      </div>
      {showText && (
        <div className={classNames('font-display font-extrabold tracking-tight', s.text, textColor)}>
          Prime<span className="text-teal-500">Haven</span>
        </div>
      )}
    </div>
  )
}
