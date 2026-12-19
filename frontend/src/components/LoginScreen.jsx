import { useState, useRef, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Sprout,
  Globe,
  Phone,
  Lock,
  ArrowRight,
  CheckCircle2,
  Circle,
} from 'lucide-react'
import { LANGUAGES } from '../i18n'

export default function LoginScreen({ onLogin }) {
  const { t, i18n } = useTranslation()
  const videoRef = useRef(null)

  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [welcoming, setWelcoming] = useState(false)

  // Slow down the background video gently (0.6x speed)
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.6
    }
  }, [])

  // Password validation rules
  const hasMinLength = password.length >= 6
  const hasLetter = /[a-zA-Z]/.test(password)
  const hasNumber = /\d/.test(password)
  const hasSpecial = /[^a-zA-Z0-9\s]/.test(password)
  const isPasswordValid =
    hasMinLength && hasLetter && hasNumber && hasSpecial

  const handlePhoneChange = (e) => {
    const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10)
    setPhone(digitsOnly)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (phone.length !== 10) {
      setError(
        i18n.language === 'bn'
          ? 'অনুগ্রহ করে ঠিক ১০ সংখ্যার একটি বৈধ মোবাইল নম্বর দিন।'
          : i18n.language === 'hi'
          ? 'कृपया ठीक 10 अंकों का सही मोबाइल नंबर दर्ज करें।'
          : 'Please enter a valid 10-digit Indian mobile number.'
      )
      return
    }

    if (!isPasswordValid) {
      setError(
        i18n.language === 'bn'
          ? 'পাসওয়ার্ডটি কমপক্ষে ৬ অক্ষরের হতে হবে এবং এতে অক্ষর, সংখ্যা ও বিশেষ চিহ্ন থাকতে হবে।'
          : i18n.language === 'hi'
          ? 'पासवर्ड कम से कम 6 अक्षरों का होना चाहिए और इसमें अक्षर, संख्या व विशेष चिह्न शामिल हों।'
          : 'Password must be at least 6 characters and include a letter, a number, and a special character.'
      )
      return
    }

    setError('')
    setWelcoming(true)

    const userData = {
      phone: `+91${phone}`,
      name: name.trim() || 'Farmer',
    }

    // Play the smooth "Welcome to PALA" transition, then enter dashboard
    setTimeout(() => {
      onLogin(userData)
    }, 1900)
  }

  const ruleText = (ok, label) => (
    <li
      className={`flex items-center gap-1.5 text-[11px] transition-colors ${
        ok ? 'text-emerald-300' : 'text-slate-300/60'
      }`}
    >
      {ok ? (
        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
      ) : (
        <Circle className="h-3.5 w-3.5 shrink-0" />
      )}
      <span>{label}</span>
    </li>
  )

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0a120e] px-4 text-slate-100">
      {/* Continuous Slow-Motion Background Video */}
      <video
        ref={videoRef}
        src="/farm-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none fixed inset-0 h-full w-full scale-105 object-cover brightness-[0.38] contrast-[1.05] saturate-[0.85]"
      />

      {/* Soft Dark-Forest Ambient Overlay (keeps video gentle on the eyes) */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#0a120e]/70 via-[#0f1c16]/45 to-[#09110d]/80" />

      {/* Top-right Language Switcher (matching frosted glass) */}
      <div className="fixed right-4 top-4 z-20 flex items-center gap-2 rounded-xl border border-white/15 bg-[#10211a]/45 px-2.5 py-1.5 shadow-lg backdrop-blur-md">
        <Globe className="h-4 w-4 text-emerald-300" />
        <select
          value={i18n.language}
          onChange={(e) => i18n.changeLanguage(e.target.value)}
          className="bg-transparent text-sm font-medium text-slate-100 outline-none"
          aria-label="Select Language"
        >
          {LANGUAGES.map((lang) => (
            <option
              key={lang.code}
              value={lang.code}
              className="bg-[#12201a] text-slate-100"
            >
              {lang.native} ({lang.name})
            </option>
          ))}
        </select>
      </div>

      {/* Main Content */}
      {welcoming ? (
        /* Smooth Welcome Transition Card */
        <div className="animate-pala-fade-up relative z-10 flex w-full max-w-sm flex-col items-center rounded-3xl border border-emerald-300/20 bg-[#0e2018]/50 p-10 text-center shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-600/80 text-white shadow-[0_0_30px_rgba(16,185,129,0.35)]">
            <Sprout className="h-9 w-9 animate-pulse" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-white">
            {i18n.language === 'bn'
              ? 'পালা-তে স্বাগতম'
              : i18n.language === 'hi'
              ? 'पाला में आपका स्वागत है'
              : 'Welcome to PALA'}
          </h2>
          <p className="mt-1.5 text-sm text-emerald-200/80">
            {name.trim()
              ? `${name.trim()} • ${
                  i18n.language === 'bn'
                    ? 'আপনার ড্যাশবোর্ড প্রস্তুত হচ্ছে...'
                    : i18n.language === 'hi'
                    ? 'आपका डैशबोर्ड तैयार हो रहा है...'
                    : 'Preparing your smart farm dashboard...'
                }`
              : i18n.language === 'bn'
              ? 'আপনার ড্যাশবোর্ড প্রস্তুত হচ্ছে...'
              : i18n.language === 'hi'
              ? 'आपका डैशबोर्ड तैयार हो रहा है...'
              : 'Preparing your smart farm dashboard...'}
          </p>

          {/* Animated Loading Bar */}
          <div className="mt-6 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div className="animate-pala-progress h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-300" />
          </div>
        </div>
      ) : (
        /* iOS Frosted-Glass Login / Register Card */
        <div className="animate-pala-fade-up relative z-10 w-full max-w-md rounded-3xl border border-white/15 bg-[#0e2018]/20 p-8 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
          {/* Brand */}
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-300/25 bg-emerald-600/75 text-white shadow-[0_0_25px_rgba(16,185,129,0.25)]">
              <Sprout className="h-7 w-7" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">
              {t('appName')}
            </h1>
            <p className="mt-1 text-xs text-emerald-300/90">{t('tagline')}</p>
          </div>

          {/* Tabs */}
          <div className="mb-6 grid grid-cols-2 rounded-2xl border border-white/10 bg-black/25 p-1">
            <button
              type="button"
              onClick={() => {
                setMode('login')
                setError('')
              }}
              className={`rounded-xl py-2 text-sm font-semibold transition ${
                mode === 'login'
                  ? 'bg-emerald-600/85 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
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
              onClick={() => {
                setMode('register')
                setError('')
              }}
              className={`rounded-xl py-2 text-sm font-semibold transition ${
                mode === 'register'
                  ? 'bg-emerald-600/85 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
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
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-200/80">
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
                  className="w-full rounded-xl border border-white/15 bg-black/25 px-3 py-2.5 text-sm text-white placeholder-slate-400 outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>
            )}

            {/* Phone Number with Locked +91 Prefix */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-200/80">
                  {i18n.language === 'bn'
                    ? 'ফোন নম্বর'
                    : i18n.language === 'hi'
                    ? 'फ़ोन नंबर'
                    : 'Phone Number'}
                </label>
                <span className="text-[11px] text-emerald-200/70">
                  {phone.length}/10 digits
                </span>
              </div>

              <div className="flex overflow-hidden rounded-xl border border-white/15 bg-black/25 transition focus-within:border-emerald-400/70 focus-within:ring-2 focus-within:ring-emerald-500/30">
                <div className="flex select-none items-center gap-1.5 border-r border-white/10 bg-emerald-950/50 px-3 py-2.5 text-sm font-medium text-emerald-300">
                  <Phone className="h-4 w-4 text-emerald-300/80" />
                  <span>+91</span>
                </div>
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={phone}
                  onChange={handlePhoneChange}
                  placeholder="10-digit mobile number"
                  className="w-full bg-transparent px-3 py-2.5 text-sm tracking-wide text-white placeholder-slate-400 outline-none"
                />
              </div>
            </div>

            {/* Password with Live Validation Checklist */}
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-200/80">
                {i18n.language === 'bn'
                  ? 'পাসওয়ার্ড / OTP'
                  : i18n.language === 'hi'
                  ? 'पासवर्ड / OTP'
                  : 'Password'}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-emerald-300/70" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-white/15 bg-black/25 py-2.5 pl-9 pr-3 text-sm text-white placeholder-slate-400 outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>

              {/* Password Instructions */}
              <ul className="mt-2.5 grid grid-cols-1 gap-1 sm:grid-cols-2">
                {ruleText(
                  hasMinLength,
                  i18n.language === 'bn'
                    ? 'কমপক্ষে ৬ অক্ষর'
                    : i18n.language === 'hi'
                    ? 'कम से कम 6 अक्षर'
                    : 'At least 6 characters'
                )}
                {ruleText(
                  hasLetter,
                  i18n.language === 'bn'
                    ? 'অন্তত ১টি অক্ষর (a-z / A-Z)'
                    : i18n.language === 'hi'
                    ? 'कम से कम 1 अक्षर (a-z / A-Z)'
                    : 'At least 1 letter (a-z / A-Z)'
                )}
                {ruleText(
                  hasNumber,
                  i18n.language === 'bn'
                    ? 'অন্তত ১টি সংখ্যা (0-9)'
                    : i18n.language === 'hi'
                    ? 'कम से कम 1 संख्या (0-9)'
                    : 'At least 1 number (0-9)'
                )}
                {ruleText(
                  hasSpecial,
                  i18n.language === 'bn'
                    ? 'অন্তত ১টি বিশেষ চিহ্ন (!@#$)'
                    : i18n.language === 'hi'
                    ? 'कम से कम 1 विशेष चिह्न (!@#$)'
                    : 'At least 1 special sign (!@#$)'
                )}
              </ul>
            </div>

            {error && (
              <p className="rounded-xl border border-red-400/30 bg-red-950/60 px-3 py-2 text-xs text-red-100">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600/90 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/50 transition hover:bg-emerald-500 active:scale-[0.98]"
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

          <p className="mt-5 text-center text-[11px] text-slate-300/60">
            Demo mode active • Ready for Amazon Cognito integration
          </p>
        </div>
      )}
    </div>
  )
}