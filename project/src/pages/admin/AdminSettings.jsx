import PageHeader from '../../components/PageHeader'
import { Input } from '../../components/FormControls'
import { useToast } from '../../context/ToastContext'

export default function AdminSettings() {
  const toast = useToast()
  return (
    <div className="max-w-3xl">
      <PageHeader title="Settings" subtitle="Platform configuration and preferences." />
      <div className="space-y-5">
        <div className="card p-6">
          <h3 className="font-display font-bold text-navy-900">Platform</h3>
          <div className="mt-4 space-y-4">
            <Input label="Platform name" defaultValue="PrimeHaven" />
            <Input label="Support email" defaultValue="support@primehaven.app" />
          </div>
        </div>
        <div className="card p-6">
          <h3 className="font-display font-bold text-navy-900">Payments (Razorpay)</h3>
          <div className="mt-4 space-y-4">
            <Input label="Razorpay Key ID" defaultValue={import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_XXXX'} />
            <p className="text-xs text-navy-400">The Razorpay Key Secret is never stored in the frontend. Signature verification happens on the backend.</p>
          </div>
        </div>
        <div className="card p-6">
          <h3 className="font-display font-bold text-navy-900">Security</h3>
          <div className="mt-4 space-y-4">
            <Input label="Cloudflare Turnstile site key" defaultValue={import.meta.env.VITE_TURNSTILE_SITE_KEY || ''} />
            <p className="text-xs text-navy-400">The auth backend does not currently verify CAPTCHA tokens. JWTs are kept in sessionStorage and cleared on logout.</p>
          </div>
        </div>
        <div className="flex justify-end">
          <button className="btn-primary" onClick={() => toast.info('Settings persistence requires a backend settings endpoint.')}>Save settings</button>
        </div>
      </div>
    </div>
  )
}
