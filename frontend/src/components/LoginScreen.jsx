import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Sprout, Globe, Phone, Lock, ArrowRight } from 'lucide-react'
import { LANGUAGES } from '../i18n'

export default function LoginScreen({ onLogin }) {
  const { t, i18n } = useTranslation()

  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [phone, setPhone] = useState('+91')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!phone.trim() || phone.trim().length < 10) {
      setError(
        i18n.language === 'bn'
          ? 'সঠিক ফোন নম্বর দিন।'
          : i18n.language === 'hi'
          ? 'कृपया सही फ़ोन नंबर दर्ज करें।'
          : 'Please enter a valid phone number.'
      )
      return
    }
    if (!password.trim()) {
      setError(
        i18n.language === 'bn'
          ? 'পাসওয়ার্ড বা OTP লিখুন।'
          : i18n.language === 'hi'
          ? 'कृपया पासवर्ड या OTP दर्ज करें।'
          : 'Please enter your password or OTP.'
      )
      return
    }

    setError('')
    // Demo auth: saves a session token locally (ready to swap for Amazon Cognito)
    onLogin({ phone: phone.trim(), name: name.trim() || 'Farmer' })
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#0f1714] px-4 text-slate-200">
      {/* Top-right Language Switcher */}
      <div className="fixed right-4 top-4 flex items-center gap-2 rounded-lg border border-emerald-800/60 bg-[#17231e] px-2.5 py-1.5">
        <Globe className="h-4 w-4 text-emerald-400" />
        <select
          value={i18n.language}
          onChange={(e) => i18n.changeLanguage(e.target.value)}
          className="bg-transparent text-sm font-medium text-slate-200 outline-none"
          aria-label="Select Language"
        >
          {LANGUAGES.map((lang) => (
            <option
              key={lang.code}
              value={lang.code}
              className="bg-[#17231e] text-slate-200"
            >
              {lang.native} ({lang.name})
            </option>
          ))}
        </select>
      </div>

      {/* Card */}
      <div className="w-full max-w-md rounded-2xl border border-emerald-900/50 bg-[#15201c] p-8 shadow-xl">
        {/* Brand */}
        <div className="mb-6 flex flex-col items-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-700/80 text-white shadow-sm">
            <Sprout className="h-7 w-7" />
          </div>
          <h1 className="text-2xl font-bold text-slate-100">{t('appName')}</h1>
          <p className="mt-1 text-xs text-emerald-400/80">{t('tagline')}</p>
        </div>

        {/* Tabs */}
        <div className="mb-6 grid grid-cols-2 rounded-xl border border-emerald-900/40 bg-[#0f1714] p-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`rounded-lg py-2 text-sm font-semibold transition ${
              mode === 'login'
                ? 'bg-emerald-700 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {i18n.language === 'bn'
              ? 'লগইন'
              : i18n.language === 'hi'
              ? 'लॉगिन'
              : 'Login'}
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`rounded-lg py-2 text-sm font-semibold transition ${
              mode === 'register'
                ? 'bg-emerald-700 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {i18n.language === 'bn'
              ? 'নিবন্ধন'
              : i18n.language === 'hi'
              ? 'रजिस्टर'
              : 'Register'}
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                {i18n.language === 'bn'
                  ? 'নাম'
                  : i18n.language === 'hi'
                  ? 'नाम'
                  : 'Full Name'}
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Arijit Sinha"
                className="w-full rounded-xl border border-emerald-900/50 bg-[#0f1714] px-3 py-2.5 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900"
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
              {i18n.language === 'bn'
                ? 'ফোন নম্বর'
                : i18n.language === 'hi'
                ? 'फ़ोन नंबर'
                : 'Phone Number'}
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91XXXXXXXXXX"
                className="w-full rounded-xl border border-emerald-900/50 bg-[#0f1714] py-2.5 pl-9 pr-3 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
              {i18n.language === 'bn'
                ? 'পাসওয়ার্ড / OTP'
                : i18n.language === 'hi'
                ? 'पासवर्ड / OTP'
                : 'Password / OTP'}
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-emerald-900/50 bg-[#0f1714] py-2.5 pl-9 pr-3 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900"
              />
            </div>
          </div>

          {error && (
            <p className="rounded-lg border border-red-800/60 bg-red-950/60 px-3 py-2 text-xs text-red-200">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3 text-sm font-semibold text-white transition hover:bg-emerald-600"
          >
            {mode === 'login'
              ? i18n.language === 'bn'
                ? 'প্রবেশ করুন'
                : i18n.language === 'hi'
                ? 'लॉगिन करें'
                : 'Sign In'
              : i18n.language === 'bn'
              ? 'অ্যাকাউন্ট তৈরি করুন'
              : i18n.language === 'hi'
              ? 'खाता बनाएं'
              : 'Create Account'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="mt-5 text-center text-[11px] text-slate-500">
          Demo mode active • Ready for Amazon Cognito integration
        </p>
      </div>
    </div>
  )
}