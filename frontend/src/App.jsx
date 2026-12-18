import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import {
  Sprout,
  CloudRain,
  Thermometer,
  Droplets,
  Wind,
  AlertTriangle,
  Sparkles,
  Globe,
  Loader2,
  LogOut,
} from 'lucide-react'
import { LANGUAGES, formatNumber } from './i18n'
import ChatPanel from './components/ChatPanel'
import ProfilePanel from './components/ProfilePanel'
import LoginScreen from './components/LoginScreen'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000'

const CROPS = ['potato', 'rice', 'wheat', 'maize', 'tomato', 'mustard']
const GROWTH_STAGES = ['sowing', 'vegetative', 'flowering', 'fruiting', 'harvest']

export default function App() {
  const { t, i18n } = useTranslation()

  const [crop, setCrop] = useState('potato')
  const [growthStage, setGrowthStage] = useState('vegetative')
  const [latitude, setLatitude] = useState(23.52)
  const [longitude, setLongitude] = useState(87.31)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)
  const [user, setUser] = useState(() => {
  const saved = localStorage.getItem('pala_user')
  return saved ? JSON.parse(saved) : null
})

const handleLogin = (userData) => {
  localStorage.setItem('pala_user', JSON.stringify(userData))
  setUser(userData)
}

const handleLogout = () => {
  localStorage.removeItem('pala_user')
  setUser(null)
}

  useEffect(() => {
    const current = LANGUAGES.find((l) => l.code === i18n.language)
    document.documentElement.dir = current?.dir || 'ltr'
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  const handleLanguageChange = (e) => {
    i18n.changeLanguage(e.target.value)
  }

  const handleAnalyze = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`${API_BASE}/api/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          location: {
            latitude: Number(latitude),
            longitude: Number(longitude),
          },
          crop,
          growth_stage: growthStage,
          language: i18n.language,
        }),
      })

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`)
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(
        `Could not connect to backend. Make sure FastAPI is running on ${API_BASE}. (${err.message})`
      )
    } finally {
      setLoading(false)
    }
  }

  const severityColor = (severity) => {
    if (severity === 'high') return 'bg-red-950/60 text-red-200 border-red-800/60'
    if (severity === 'moderate') return 'bg-amber-950/50 text-amber-200 border-amber-800/50'
    return 'bg-emerald-950/60 text-emerald-200 border-emerald-800/60'
  }

  if (!user) {
  return <LoginScreen onLogin={handleLogin} />
  }

  return (
    <div className="min-h-screen bg-[#0f1714] text-slate-200">
      {/* Navbar */}
      <header className="sticky top-0 z-10 border-b border-emerald-900/40 bg-[#0f1714]/85 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700/80 text-emerald-50 shadow-sm">
              <Sprout className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold leading-tight text-slate-100">
                {t('appName')}
              </h1>
              <p className="text-xs text-emerald-400/80">{t('tagline')}</p>
            </div>
          </div>

          {/* 22-Language Switcher */}
          <div className="flex items-center gap-2 rounded-lg border border-emerald-800/60 bg-[#17231e] px-2.5 py-1.5">
            <Globe className="h-4 w-4 text-emerald-400" />
            <select
              value={i18n.language}
              onChange={handleLanguageChange}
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

          <div className="flex items-center gap-2">
            {/* existing 22-Language Switcher div stays here */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 rounded-lg border border-emerald-900/50 bg-[#17231e] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-red-800/60 hover:text-red-300"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-4 py-8">
        {/* Form Card */}
        <form
          onSubmit={handleAnalyze}
          className="rounded-2xl border border-emerald-900/40 bg-[#15201c] p-6 shadow-sm"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                {t('crop')}
              </label>
              <select
                value={crop}
                onChange={(e) => setCrop(e.target.value)}
                className="w-full rounded-xl border border-emerald-900/50 bg-[#0f1714] px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900"
              >
                {CROPS.map((c) => (
                  <option key={c} value={c} className="bg-[#17231e]">
                    {t(`crops.${c}`)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                {t('growthStage')}
              </label>
              <select
                value={growthStage}
                onChange={(e) => setGrowthStage(e.target.value)}
                className="w-full rounded-xl border border-emerald-900/50 bg-[#0f1714] px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900"
              >
                {GROWTH_STAGES.map((stage) => (
                  <option key={stage} value={stage} className="bg-[#17231e]">
                    {t(`stages.${stage}`)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                {t('latitude')}
              </label>
              <input
                type="number"
                step="0.01"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                className="w-full rounded-xl border border-emerald-900/50 bg-[#0f1714] px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
                {t('longitude')}
              </label>
              <input
                type="number"
                step="0.01"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                className="w-full rounded-xl border border-emerald-900/50 bg-[#0f1714] px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600 disabled:opacity-60 sm:w-auto"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                {t('analyzing')}
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                {t('analyzeBtn')}
              </>
            )}
          </button>
        </form>

        {/* Error Message */}
        {error && (
          <div className="mt-6 rounded-xl border border-red-800/60 bg-red-950/60 p-4 text-sm text-red-200">
            {error}
          </div>
        )}

        {/* Results */}
        {result && (
          <div className="mt-8 space-y-6">
            {/* Weather Cards */}
            <section>
              <h2 className="mb-3 text-base font-bold text-slate-100">
                {t('weatherOverview')}
              </h2>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div className="rounded-2xl border border-emerald-900/40 bg-[#15201c] p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <Thermometer className="h-4 w-4 text-orange-400" />
                    {t('tempRange')}
                  </div>
                  <p className="mt-2 text-xl font-bold text-slate-100">
                    {formatNumber(result.weather.minimum_temperature, i18n.language)}°C –{' '}
                    {formatNumber(result.weather.maximum_temperature, i18n.language)}°C
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-900/40 bg-[#15201c] p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <Droplets className="h-4 w-4 text-sky-400" />
                    {t('humidity')}
                  </div>
                  <p className="mt-2 text-xl font-bold text-slate-100">
                    {formatNumber(result.weather.humidity, i18n.language)}%
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-900/40 bg-[#15201c] p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <CloudRain className="h-4 w-4 text-blue-400" />
                    {t('rainfall')}
                  </div>
                  <p className="mt-2 text-xl font-bold text-slate-100">
                    {formatNumber(result.weather.rainfall_mm, i18n.language)} mm
                  </p>
                </div>

                <div className="rounded-2xl border border-emerald-900/40 bg-[#15201c] p-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                    <Wind className="h-4 w-4 text-teal-400" />
                    {t('wind')}
                  </div>
                  <p className="mt-2 text-xl font-bold text-slate-100">
                    {formatNumber(result.weather.wind_speed_kmh, i18n.language)} km/h
                  </p>
                </div>
              </div>
            </section>

            {/* Risk Assessment */}
            <section>
              <h2 className="mb-3 text-base font-bold text-slate-100">
                {t('riskAssessment')}
              </h2>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {result.risks.map((risk, idx) => (
                  <div
                    key={idx}
                    className={`rounded-2xl border p-5 ${severityColor(
                      risk.severity
                    )}`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 font-bold">
                        <AlertTriangle className="h-5 w-5" />
                        {t(`riskTypes.${risk.type}`)} {t('riskTitle')}
                      </div>
                      <span className="rounded-full bg-black/30 px-3 py-0.5 text-xs font-bold uppercase">
                        {t(`severity.${risk.severity}`)} •{' '}
                        {formatNumber(risk.score, i18n.language)}/
                        {formatNumber(100, i18n.language)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm opacity-90">{risk.explanation}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* AI Advisory */}
            <section className="rounded-2xl border border-emerald-800/50 bg-emerald-950/40 p-6">
              <div className="flex items-center gap-2 text-emerald-300">
                <Sparkles className="h-5 w-5 text-emerald-400" />
                <h2 className="text-base font-bold">{t('aiAdvisory')}</h2>
              </div>
              <p className="mt-2 text-sm font-medium text-slate-100">
                {result.advisory.summary}
              </p>
              <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm text-slate-300">
                {result.advisory.recommendations.map((rec, idx) => (
                  <li key={idx}>{rec}</li>
                ))}
              </ul>
            </section>
          </div>
        )}

        {/* AI Farming Chatbot */}
        <ChatPanel crop={crop} />
        {/* Farmer Profile */}
        <ProfilePanel />
      </main>
    </div>
  )
}