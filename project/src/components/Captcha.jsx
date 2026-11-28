import { useEffect } from 'react'
import { ShieldCheck } from 'lucide-react'
import PropTypes from 'prop-types'
import { classNames } from '../utils/helpers'

const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY?.trim() || ''

export default function Captcha({ onChange, className }) {
  useEffect(() => {
    onChange?.(null)
  }, [onChange])

  return (
    <div className={classNames('rounded-lg border border-warning-200 bg-warning-50 px-4 py-3', className)}>
      <div className="flex items-start gap-2 text-sm text-warning-700">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          {SITE_KEY
            ? 'Turnstile site key is configured, but the authentication backend does not verify CAPTCHA tokens. CAPTCHA is unavailable.'
            : 'Turnstile site key and authentication backend verification are not configured. Login and registration require a verified CAPTCHA.'}
        </p>
      </div>
    </div>
  )
}

Captcha.propTypes = {
  onChange: PropTypes.func,
  className: PropTypes.string,
}
