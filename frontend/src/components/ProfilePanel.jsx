import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { UserCircle, Save, CheckCircle2, Loader2 } from 'lucide-react'
import { LANGUAGES } from '../i18n'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000'
const ALL_CROPS = ['potato', 'rice', 'wheat', 'maize', 'tomato', 'mustard']

export default function ProfilePanel({ onSaveLanguage }) {
  const { t, i18n } = useTranslation()

  const [profile, setProfile] = useState({
    user_id: 'farmer_001',
    name: '',
    phone: '',
    state: '',
    district: '',
    preferred_language: i18n.language,
    crops: [],
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [savedMsg, setSavedMsg] = useState(false)

  // Load current profile from FastAPI on mount
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/auth/profile`)
        if (res.ok) {
          const data = await res.json()
          setProfile(data)
        }
      } catch (err) {
        console.error('Failed to load profile:', err)
      } finally {
        setLoading(false)
      }
    }
    loadProfile()
  }, [])

  const toggleCrop = (crop) => {
    setProfile((prev) => {
      const exists = prev.crops.includes(crop)
      return {
        ...prev,
        crops: exists
          ? prev.crops.filter((c) => c !== crop)
          : [...prev.crops, crop],
      }
    })
  }

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    setSavedMsg(false)

    try {
      const res = await fetch(`${API_BASE}/api/auth/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile),
      })

      if (res.ok) {
        const updated = await res.json()
        setProfile(updated)
        if (updated.preferred_language) {
          i18n.changeLanguage(updated.preferred_language)
          if (onSaveLanguage) onSaveLanguage(updated.preferred_language)
        }
        setSavedMsg(true)
        setTimeout(() => setSavedMsg(false), 3000)
      }
    } catch (err) {
      console.error('Failed to save profile:', err)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="mt-8 flex items-center justify-center rounded-2xl border border-emerald-900/40 bg-[#15201c] p-8 text-sm text-slate-400">
        <Loader2 className="mr-2 h-4 w-4 animate-spin text-emerald-400" />
        Loading profile...
      </div>
    )
  }

  return (
    <section className="mt-8 rounded-2xl border border-emerald-900/40 bg-[#15201c] p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-2.5 border-b border-emerald-900/40 pb-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-900/50 text-emerald-400">
          <UserCircle className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-base font-bold text-slate-100">
            {i18n.language === 'bn'
              ? 'কৃষক প্রোফাইল'
              : i18n.language === 'hi'
              ? 'किसान प्रोफ़ाइल'
              : 'Farmer Profile'}
          </h2>
          <p className="text-xs text-slate-400">
            {i18n.language === 'bn'
              ? 'আপনার তথ্য ও পছন্দের ভাষা সংরক্ষণ করুন'
              : i18n.language === 'hi'
              ? 'अपनी जानकारी और पसंदीदा भाषा सहेजें'
              : 'Manage your farm details, crops, and preferred language'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
              {i18n.language === 'bn' ? 'নাম' : i18n.language === 'hi' ? 'नाम' : 'Full Name'}
            </label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="w-full rounded-xl border border-emerald-900/50 bg-[#0f1714] px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
              {i18n.language === 'bn' ? 'ফোন নম্বর' : i18n.language === 'hi' ? 'फ़ोन नंबर' : 'Phone Number'}
            </label>
            <input
              type="text"
              value={profile.phone}
              onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              className="w-full rounded-xl border border-emerald-900/50 bg-[#0f1714] px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
              {i18n.language === 'bn' ? 'রাজ্য' : i18n.language === 'hi' ? 'राज्य' : 'State'}
            </label>
            <input
              type="text"
              value={profile.state}
              onChange={(e) => setProfile({ ...profile, state: e.target.value })}
              className="w-full rounded-xl border border-emerald-900/50 bg-[#0f1714] px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
              {i18n.language === 'bn' ? 'জেলা' : i18n.language === 'hi' ? 'ज़िला' : 'District'}
            </label>
            <input
              type="text"
              value={profile.district}
              onChange={(e) => setProfile({ ...profile, district: e.target.value })}
              className="w-full rounded-xl border border-emerald-900/50 bg-[#0f1714] px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-400">
            {i18n.language === 'bn'
              ? 'পছন্দের ভাষা'
              : i18n.language === 'hi'
              ? 'पसंदीदा भाषा'
              : 'Preferred Language'}
          </label>
          <select
            value={profile.preferred_language}
            onChange={(e) =>
              setProfile({ ...profile, preferred_language: e.target.value })
            }
            className="w-full rounded-xl border border-emerald-900/50 bg-[#0f1714] px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900 sm:w-64"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code} className="bg-[#17231e]">
                {lang.native} ({lang.name})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-400">
            {i18n.language === 'bn'
              ? 'আপনার ফসলসমূহ'
              : i18n.language === 'hi'
              ? 'आपकी फसलें'
              : 'My Crops'}
          </label>
          <div className="flex flex-wrap gap-2">
            {ALL_CROPS.map((c) => {
              const selected = profile.crops.includes(c)
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => toggleCrop(c)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                    selected
                      ? 'border-emerald-600 bg-emerald-700/80 text-white'
                      : 'border-emerald-900/50 bg-[#0f1714] text-slate-300 hover:border-emerald-700'
                  }`}
                >
                  {t(`crops.${c}`)}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600 disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {i18n.language === 'bn'
              ? 'সংরক্ষণ করুন'
              : i18n.language === 'hi'
              ? 'सहेजें'
              : 'Save Profile'}
          </button>

          {savedMsg && (
            <span className="flex items-center gap-1.5 text-sm text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              Saved!
            </span>
          )}
        </div>
      </form>
    </section>
  )
}