import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { User, Save, CheckCircle2, AlertCircle } from 'lucide-react'
import { LANGUAGES } from '../i18n'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000'
const CROPS = ['potato', 'rice', 'wheat', 'maize', 'tomato', 'mustard']

export default function ProfilePanel() {
  const { t, i18n } = useTranslation()

  // Start empty so only watermark placeholders show until the farmer types
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [stateName, setStateName] = useState('')
  const [district, setDistrict] = useState('')
  const [language, setLanguage] = useState(i18n.language || 'en')
  const [crops, setCrops] = useState(['potato', 'rice'])
  const [saving, setSaving] = useState(false)
  const [savedMsg, setSavedMsg] = useState('')
  const [isError, setIsError] = useState(false)

  const toggleCrop = (crop) => {
    setCrops((prev) =>
      prev.includes(crop) ? prev.filter((c) => c !== crop) : [...prev, crop]
    )
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setSavedMsg('')
    setIsError(false)

    try {
      const response = await fetch(`${API_BASE}/api/auth/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: phone || 'demo-farmer',
          name,
          phone,
          state: stateName,
          district,
          preferred_language: language,
          crops,
        }),
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      // Also update the active UI language if changed here
      if (language !== i18n.language) {
        i18n.changeLanguage(language)
      }

      setSavedMsg(
        i18n.language === 'bn'
          ? 'প্রোফাইল সফলভাবে সংরক্ষিত হয়েছে!'
          : i18n.language === 'hi'
          ? 'प्रोफ़ाइल सफलतापूर्वक सहेजी गई!'
          : 'Profile saved successfully!'
      )
      setTimeout(() => setSavedMsg(''), 3000)
    } catch (err) {
      setIsError(true)
      setSavedMsg(`Could not save profile (${err.message})`)
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="rounded-3xl border border-white/15 bg-[#0e2018]/30 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl">
      {/* Header */}
      <div className="mb-5 flex items-center gap-3 border-b border-white/10 pb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-300/25 bg-emerald-600/30 text-emerald-300">
          <User className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-base font-bold text-white">
            {i18n.language === 'bn'
              ? 'কৃষক প্রোফাইল'
              : i18n.language === 'hi'
              ? 'किसान प्रोफ़ाइल'
              : 'Farmer Profile'}
          </h2>
          <p className="text-xs text-slate-300/75">
            {i18n.language === 'bn'
              ? 'আপনার তথ্য ও পছন্দের ভাষা সংরক্ষণ করুন'
              : i18n.language === 'hi'
              ? 'अपनी जानकारी और पसंदीदा भाषा सहेजें'
              : 'Manage your farm details, crops, and preferred language'}
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSave} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
              className="w-full rounded-xl border border-white/15 bg-black/25 px-3 py-2.5 text-sm text-white placeholder-slate-400/70 outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-200/80">
              {i18n.language === 'bn'
                ? 'ফোন নম্বর'
                : i18n.language === 'hi'
                ? 'फ़ोन नंबर'
                : 'Phone Number'}
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. +91 9876543210"
              className="w-full rounded-xl border border-white/15 bg-black/25 px-3 py-2.5 text-sm text-white placeholder-slate-400/70 outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-200/80">
              {i18n.language === 'bn'
                ? 'রাজ্য'
                : i18n.language === 'hi'
                ? 'राज्य'
                : 'State'}
            </label>
            <input
              type="text"
              value={stateName}
              onChange={(e) => setStateName(e.target.value)}
              placeholder="e.g. West Bengal"
              className="w-full rounded-xl border border-white/15 bg-black/25 px-3 py-2.5 text-sm text-white placeholder-slate-400/70 outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-200/80">
              {i18n.language === 'bn'
                ? 'জেলা'
                : i18n.language === 'hi'
                ? 'ज़िला'
                : 'District'}
            </label>
            <input
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder="e.g. Paschim Bardhaman"
              className="w-full rounded-xl border border-white/15 bg-black/25 px-3 py-2.5 text-sm text-white placeholder-slate-400/70 outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-200/80">
            {i18n.language === 'bn'
              ? 'পছন্দের ভাষা'
              : i18n.language === 'hi'
              ? 'पसंदीदा भाषा'
              : 'Preferred Language'}
          </label>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-black/25 px-3 py-2.5 text-sm text-white outline-none transition focus:border-emerald-400/70 focus:ring-2 focus:ring-emerald-500/30 sm:w-1/2"
          >
            {LANGUAGES.map((lang) => (
              <option
                key={lang.code}
                value={lang.code}
                className="bg-[#12201a] text-white"
              >
                {lang.native} ({lang.name})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-200/80">
            {i18n.language === 'bn'
              ? 'আপনার ফসলসমূহ'
              : i18n.language === 'hi'
              ? 'आपकी फसलें'
              : 'My Crops'}
          </label>
          <div className="flex flex-wrap gap-2">
            {CROPS.map((crop) => {
              const active = crops.includes(crop)
              return (
                <button
                  key={crop}
                  type="button"
                  onClick={() => toggleCrop(crop)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-emerald-400/60 bg-emerald-600/80 text-white'
                      : 'border-white/15 bg-black/25 text-slate-300 hover:border-emerald-400/40'
                  }`}
                >
                  {t(`crops.${crop}`)}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-emerald-600/90 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:bg-emerald-500 disabled:opacity-60"
          >
            <Save className="h-4 w-4" />
            {saving
              ? 'Saving...'
              : i18n.language === 'bn'
              ? 'সংরক্ষণ করুন'
              : i18n.language === 'hi'
              ? 'सहेजें'
              : 'Save Profile'}
          </button>

          {savedMsg && (
            <span
              className={`flex items-center gap-1.5 text-xs font-medium ${
                isError ? 'text-red-400' : 'text-emerald-300'
              }`}
            >
              {isError ? (
                <AlertCircle className="h-4 w-4" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
              {savedMsg}
            </span>
          )}
        </div>
      </form>
    </section>
  )
}