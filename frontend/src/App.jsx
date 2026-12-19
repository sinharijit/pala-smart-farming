import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import {
  CloudRain,
  Thermometer,
  Droplets,
  Wind,
  AlertTriangle,
  Sparkles,
  Globe,
  Loader2,
  X,
  ShieldAlert,
} from 'lucide-react'
import { LANGUAGES, formatNumber } from './i18n'
import ChatPanel from './components/ChatPanel'
import ProfilePanel from './components/ProfilePanel'
import LoginScreen from './components/LoginScreen'
import Sidebar from './components/Sidebar'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000'

const CROPS = ['potato', 'rice', 'wheat', 'maize', 'tomato', 'mustard']
const GROWTH_STAGES = ['sowing', 'vegetative', 'flowering', 'fruiting', 'harvest']

// Detect severe climate risks in advance from live weather data
function getWeatherAlerts(weather, lang) {
  if (!weather) return []
  const alerts = []

  if (weather.minimum_temperature <= 4) {
    alerts.push({
      id: 'frost',
      level: 'high',
      title:
        lang === 'bn'
          ? 'তীব্র শৈত্যপ্রবাহ / পाला সতর্কতা'
          : lang === 'hi'
          ? 'पाला / शीतलहर चेतावनी'
          : 'Frost / Cold Wave Alert',
      message:
        lang === 'bn'
          ? `সর্বনিম্ন তাপমাত্রা ${formatNumber(weather.minimum_temperature, lang)}°C হতে পারে। ফসল ঢেকে রাখার ব্যবস্থা করুন।`
          : lang === 'hi'
          ? `न्यूनतम तापमान ${formatNumber(weather.minimum_temperature, lang)}°C तक गिर सकता है। फसलों को पाले से बचाएं।`
          : `Minimum temperature may drop to ${weather.minimum_temperature}°C. Protect sensitive crops from frost damage.`,
    })
  }

  if (weather.maximum_temperature >= 35) {
    alerts.push({
      id: 'heat',
      level: 'high',
      title:
        lang === 'bn'
          ? 'তাপদাহ সতর্কতা'
          : lang === 'hi'
          ? 'लू / गर्मी की चेतावनी'
          : 'Heatwave Alert',
      message:
        lang === 'bn'
          ? `সর্বোচ্চ তাপমাত্রা ${formatNumber(weather.maximum_temperature, lang)}°C ছাড়িয়ে যেতে পারে। পর্যাপ্ত সেচ দিন।`
          : lang === 'hi'
          ? `अधिकतम तापमान ${formatNumber(weather.maximum_temperature, lang)}°C तक पहुंच सकता है। सिंचाई बनाए रखें।`
          : `Maximum temperature may reach ${weather.maximum_temperature}°C. Ensure adequate irrigation to avoid heat stress.`,
    })
  }

  if (weather.rainfall_mm >= 20) {
    alerts.push({
      id: 'rain',
      level: 'high',
      title:
        lang === 'bn'
          ? 'ভারী বৃষ্টির সতর্কতা'
          : lang === 'hi'
          ? 'भारी बारिश की चेतावनी'
          : 'Heavy Rain Alert',
      message:
        lang === 'bn'
          ? `প্রায় ${formatNumber(weather.rainfall_mm, lang)} mm বৃষ্টির সম্ভাবনা। জমিতে জল নিষ্কাশনের ব্যবস্থা রাখুন।`
          : lang === 'hi'
          ? `लगभग ${formatNumber(weather.rainfall_mm, lang)} mm बारिश की संभावना है। खेत में जल निकासी सुनिश्चित करें।`
          : `Heavy rainfall (${weather.rainfall_mm} mm) expected. Keep field drainage channels clear to prevent waterlogging.`,
    })
  }

  if (weather.wind_speed_kmh >= 40) {
    alerts.push({
      id: 'storm',
      level: 'high',
      title:
        lang === 'bn'
          ? 'ঝড় ও দমকা হাওয়ার সতর্কতা'
          : lang === 'hi'
          ? 'आंधी / तेज़ हवा की चेतावनी'
          : 'Storm / High Wind Alert',
      message:
        lang === 'bn'
          ? `বাতাসের গতি ${formatNumber(weather.wind_speed_kmh, lang)} km/h হতে পারে। উঁচু ফসল ও সরঞ্জাম নিরাপদ রাখুন।`
          : lang === 'hi'
          ? `हवा की गति ${formatNumber(weather.wind_speed_kmh, lang)} km/h तक हो सकती है। फसलों व उपकरणों को सुरक्षित रखें।`
          : `Strong winds (${weather.wind_speed_kmh} km/h) expected. Secure loose equipment and support tall crops.`,
    })
  }

  return alerts
}

export default function App() {
  const { t, i18n } = useTranslation()
  const videoRef = useRef(null)

  const [crop, setCrop] = useState('potato')
  const [growthStage, setGrowthStage] = useState('vegetative')
  const [latitude, setLatitude] = useState(23.52)
  const [longitude, setLongitude] = useState(87.31)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)

  // Always-visible Live Weather state
  const [liveWeather, setLiveWeather] = useState(null)
  const [weatherLoading, setWeatherLoading] = useState(false)

  // Sidebar & Profile Modal state
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [showProfileModal, setShowProfileModal] = useState(false)

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('pala_user')
    return saved ? JSON.parse(saved) : null
  })

  // Slow down the background video gently (0.6x speed)
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.6
    }
  }, [user])

  useEffect(() => {
    const current = LANGUAGES.find((l) => l.code === i18n.language)
    document.documentElement.dir = current?.dir || 'ltr'
    document.documentElement.lang = i18n.language
  }, [i18n.language])

  // Fetch Live Weather automatically when dashboard loads or coordinates change
  useEffect(() => {
    if (!user) return
    let cancelled = false

    const fetchLiveWeather = async () => {
      setWeatherLoading(true)
      try {
        const res = await fetch(
          `${API_BASE}/api/weather?latitude=${encodeURIComponent(
            latitude
          )}&longitude=${encodeURIComponent(longitude)}`
        )
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        if (!cancelled) {
          setLiveWeather(data.weather || data)
        }
      } catch {
        // Silently fail if backend is still starting up
      } finally {
        if (!cancelled) setWeatherLoading(false)
      }
    }

    fetchLiveWeather()
    return () => {
      cancelled = true
    }
  }, [user, latitude, longitude])

  const handleLogin = (userData) => {
    localStorage.setItem('pala_user', JSON.stringify(userData))
    setUser(userData)
  }

  const handleLogout = () => {
    localStorage.removeItem('pala_user')
    setUser(null)
  }

  const handleLanguageChange = (e) => {
    i18n.changeLanguage(e.target.value)
  }

  const runAnalysis = async (langCode) => {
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
          language: langCode,
        }),
      })

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`)
      }

      const data = await response.json()
      setResult(data)
      if (data.weather) setLiveWeather(data.weather)
    } catch (err) {
      setError(
        `Could not connect to backend. Make sure FastAPI is running on ${API_BASE}. (${err.message})`
      )
    } finally {
      setLoading(false)
    }
  }

  const handleAnalyze = (e) => {
    e.preventDefault()
    runAnalysis(i18n.language)
  }

  // Automatically re-fetch AI risk explanation & recommendations when language changes
  useEffect(() => {
    if (result && result.advisory?.language !== i18n.language) {
      runAnalysis(i18n.language)
    }
  }, [i18n.language])

  const severityColor = (severity) => {
    if (severity === 'high')
      return 'bg-red-950/35 text-red-100 border-red-400/30 backdrop-blur-md'
    if (severity === 'moderate')
      return 'bg-amber-950/35 text-amber-100 border-amber-400/30 backdrop-blur-md'
    return 'bg-emerald-950/35 text-emerald-100 border-emerald-400/30 backdrop-blur-md'
  }

  const displayedWeather = result?.weather || liveWeather
  const weatherAlerts = getWeatherAlerts(displayedWeather, i18n.language)

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#0a120e] text-slate-100">
      {/* Continuous Slow-Motion Background Video */}
      <video
        ref={videoRef}
        src="/farm-bg.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="pointer-events-none fixed inset-0 h-full w-full scale-105 object-cover brightness-[0.35] contrast-[1.05] saturate-[0.85]"
      />

      {/* Soft Dark-Forest Ambient Overlay */}
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#0a120e]/75 via-[#0f1c16]/50 to-[#09110d]/85" />

      {/* Slidable Gemini-Style Left Sidebar */}
      <Sidebar
        open={sidebarOpen}
        onToggle={() => setSidebarOpen((prev) => !prev)}
        user={user}
        onOpenProfile={() => setShowProfileModal(true)}
        onLogout={handleLogout}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
      />

      {/* Main Content Area (shifts smoothly with sidebar) */}
      <div
        className={`relative z-10 min-h-screen transition-all duration-300 ease-in-out ${
          sidebarOpen ? 'pl-64' : 'pl-[72px]'
        }`}
      >
        {/* Minimal Top Header (Language Switcher Only) */}
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#0e2018]/20 backdrop-blur-md">
          <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
            <p className="text-sm font-medium text-emerald-300/90">
              {t('tagline')}
            </p>

            {/* 22-Language Switcher */}
            <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#0e2018]/35 px-2.5 py-1.5 backdrop-blur-md">
              <Globe className="h-4 w-4 text-emerald-300" />
              <select
                value={i18n.language}
                onChange={handleLanguageChange}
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
          </div>
        </header>

        {/* Main Workspace */}
        <main className="mx-auto max-w-5xl px-4 py-8">
          {/* Proactive Climate Alerts Banner (only shown when severe weather detected) */}
          {weatherAlerts.length > 0 && (
            <div className="mb-6 space-y-2">
              {weatherAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-start gap-3 rounded-2xl border border-red-400/40 bg-red-950/45 p-4 text-red-100 shadow-lg backdrop-blur-md"
                >
                  <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
                  <div>
                    <p className="text-sm font-bold">{alert.title}</p>
                    <p className="mt-0.5 text-xs text-red-100/90">
                      {alert.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Always-Visible Live Weather Overview */}
          <section className="mb-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-white drop-shadow">
                {t('weatherOverview')}
              </h2>
              {weatherLoading && (
                <span className="flex items-center gap-1.5 text-xs text-emerald-300/80">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Updating...
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-2xl border border-white/15 bg-[#0e2018]/20 p-4 shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-200/80">
                  <Thermometer className="h-4 w-4 text-orange-300" />
                  {t('tempRange')}
                </div>
                <p className="mt-2 text-xl font-bold text-white">
                  {displayedWeather
                    ? `${formatNumber(
                        displayedWeather.minimum_temperature,
                        i18n.language
                      )}°C – ${formatNumber(
                        displayedWeather.maximum_temperature,
                        i18n.language
                      )}°C`
                    : '--°C'}
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#0e2018]/20 p-4 shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-200/80">
                  <Droplets className="h-4 w-4 text-sky-300" />
                  {t('humidity')}
                </div>
                <p className="mt-2 text-xl font-bold text-white">
                  {displayedWeather
                    ? `${formatNumber(displayedWeather.humidity, i18n.language)}%`
                    : '--%'}
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#0e2018]/20 p-4 shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-200/80">
                  <CloudRain className="h-4 w-4 text-blue-300" />
                  {t('rainfall')}
                </div>
                <p className="mt-2 text-xl font-bold text-white">
                  {displayedWeather
                    ? `${formatNumber(
                        displayedWeather.rainfall_mm,
                        i18n.language
                      )} mm`
                    : '-- mm'}
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-[#0e2018]/20 p-4 shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-200/80">
                  <Wind className="h-4 w-4 text-teal-300" />
                  {t('wind')}
                </div>
                <p className="mt-2 text-xl font-bold text-white">
                  {displayedWeather
                    ? `${formatNumber(
                        displayedWeather.wind_speed_kmh,
                        i18n.language
                      )} km/h`
                    : '-- km/h'}
                </p>
              </div>
            </div>
          </section>

          {/* Form Card (/20 frosted glass) */}
          <form
            onSubmit={handleAnalyze}
            className="rounded-3xl border border-white/15 bg-[#0e2018]/20 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-md"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-200/80">
                  {t('crop')}
                </label>
                <select
                  value={crop}
                  onChange={(e) => setCrop(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black/25 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-500/30"
                >
                  {CROPS.map((c) => (
                    <option key={c} value={c} className="bg-[#12201a] text-white">
                      {t(`crops.${c}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-200/80">
                  {t('growthStage')}
                </label>
                <select
                  value={growthStage}
                  onChange={(e) => setGrowthStage(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black/25 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-500/30"
                >
                  {GROWTH_STAGES.map((stage) => (
                    <option key={stage} value={stage} className="bg-[#12201a] text-white">
                      {t(`stages.${stage}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-200/80">
                  {t('latitude')}
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black/25 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-200/80">
                  {t('longitude')}
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-black/25 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-500/30"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600/90 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-950/40 transition hover:bg-emerald-500 disabled:opacity-60 sm:w-auto"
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
            <div className="mt-6 rounded-xl border border-red-400/30 bg-red-950/50 p-4 text-sm text-red-100 backdrop-blur-md">
              {error}
            </div>
          )}

          {/* Risk & AI Advisory Results */}
          {result && (
            <div className="mt-8 space-y-6">
              {/* Risk Assessment */}
              <section>
                <h2 className="mb-3 text-base font-bold text-white drop-shadow">
                  {t('riskAssessment')}
                </h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {result.risks.map((risk, idx) => (
                    <div
                      key={idx}
                      className={`rounded-2xl border p-5 shadow-lg ${severityColor(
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
                      <p className="mt-2 text-sm opacity-95">{risk.explanation}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* AI Advisory */}
              <section className="rounded-3xl border border-emerald-300/20 bg-[#0e2018]/20 p-6 shadow-lg backdrop-blur-md">
                <div className="flex items-center gap-2 text-emerald-300">
                  <Sparkles className="h-5 w-5 text-emerald-300" />
                  <h2 className="text-base font-bold">{t('aiAdvisory')}</h2>
                </div>
                <p className="mt-2 text-sm font-medium text-white">
                  {result.advisory.summary}
                </p>
                <ul className="mt-3 list-inside list-disc space-y-1.5 text-sm text-slate-200">
                  {result.advisory.recommendations.map((rec, idx) => (
                    <li key={idx}>{rec}</li>
                  ))}
                </ul>
              </section>
            </div>
          )}

          {/* AI Farming Chatbot */}
          <ChatPanel crop={crop} />
        </main>
      </div>

      {/* Centered Frosted-Glass Farmer Profile Pop-Up Modal */}
      {showProfileModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setShowProfileModal(false)}
        >
          <div
            className="animate-pala-fade-up relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowProfileModal(false)}
              className="absolute right-6 top-6 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/40 text-slate-200 transition hover:bg-red-500/40 hover:text-white"
              title="Close Profile"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Climate Alert Notification Inside Farmer Profile */}
            {weatherAlerts.length > 0 && (
              <div className="mb-3 space-y-2 rounded-2xl border border-red-400/40 bg-red-950/75 p-4 text-red-100 backdrop-blur-xl">
                {weatherAlerts.map((alert) => (
                  <div key={alert.id} className="flex items-start gap-2.5">
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                    <div>
                      <p className="text-xs font-bold">{alert.title}</p>
                      <p className="text-[11px] text-red-100/85">
                        {alert.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <ProfilePanel />
          </div>
        </div>
      )}
    </div>
  )
}