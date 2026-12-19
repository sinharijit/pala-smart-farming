import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { MessageSquare, Send, BookOpen, Loader2, Bot, User } from 'lucide-react'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://127.0.0.1:8000'

export default function ChatPanel({ crop }) {
  const { t, i18n } = useTranslation()

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text:
        i18n.language === 'bn'
          ? 'নমস্কার! আপনার ফসল, আবহাওয়া বা রোগবালাই সম্পর্কে যেকোনো প্রশ্ন করতে পারেন।'
          : i18n.language === 'hi'
          ? 'नमस्ते! अपनी फसल, मौसम या रोगों के बारे में कोई भी प्रश्न पूछें।'
          : 'Hello! Ask me anything about your crop, weather risks, or farming practices.',
      sources: [],
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSend = async (e) => {
    e.preventDefault()
    const question = input.trim()
    if (!question || loading) return

    setMessages((prev) => [...prev, { role: 'user', text: question }])
    setInput('')
    setLoading(true)

    try {
      const response = await fetch(`${API_BASE}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          language: i18n.language,
          crop,
        }),
      })

      if (!response.ok) {
        throw new Error(`Server responded with ${response.status}`)
      }

      const data = await response.json()
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: data.answer,
          sources: data.sources || [],
        },
      ])
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: `Could not reach the backend server. (${err.message})`,
          sources: [],
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    // <section className="mt-8 rounded-2xl border border-emerald-900/40 bg-[#15201c] shadow-sm">
    <section className="mt-8 rounded-3xl border border-white/15 bg-[#0e2018]/20 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-emerald-900/40 px-6 py-4">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-900/50 text-emerald-400">
          <MessageSquare className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-base font-bold text-slate-100">
            {i18n.language === 'bn'
              ? 'এআই কৃষি সহায়ক চ্যাট'
              : i18n.language === 'hi'
              ? 'एआई कृषि सहायक चैट'
              : 'AI Farming Assistant'}
          </h2>
          <p className="text-xs text-slate-400">
            {i18n.language === 'bn'
              ? 'গবেষণা নথির ভিত্তিতে উত্তর'
              : i18n.language === 'hi'
              ? 'अनुसंधान दस्तावेजों पर आधारित उत्तर'
              : 'Powered by agricultural research documents (RAG)'}
          </p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="max-h-96 space-y-4 overflow-y-auto px-6 py-5">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex gap-3 ${
              msg.role === 'user' ? 'justify-end' : 'justify-start'
            }`}
          >
            {msg.role === 'assistant' && (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-900/60 text-emerald-400">
                <Bot className="h-4 w-4" />
              </div>
            )}

            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                msg.role === 'user'
                  ? 'bg-emerald-700 text-white'
                  : 'bg-[#0f1714] text-slate-200 border border-emerald-900/40'
              }`}
            >
              <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>

              {/* Source References */}
              {msg.sources && msg.sources.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-2 border-t border-emerald-900/40 pt-2">
                  {msg.sources.map((src, sIdx) => (
                    <span
                      key={sIdx}
                      className="inline-flex items-center gap-1 rounded-md bg-emerald-950/80 px-2 py-0.5 text-xs font-medium text-emerald-300"
                    >
                      <BookOpen className="h-3 w-3" />
                      {src.title}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {msg.role === 'user' && (
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-700 text-slate-200">
                <User className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <Loader2 className="h-4 w-4 animate-spin text-emerald-400" />
            Thinking...
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSend}
        className="flex items-center gap-2 border-t border-emerald-900/40 px-4 py-3"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            i18n.language === 'bn'
              ? 'আপনার ফসল সম্পর্কে প্রশ্ন লিখুন...'
              : i18n.language === 'hi'
              ? 'अपनी फसल के बारे में प्रश्न लिखें...'
              : `Ask a question about ${t(`crops.${crop}`)}...`
          }
          className="flex-1 rounded-xl border border-emerald-900/50 bg-[#0f1714] px-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-900"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-white transition hover:bg-emerald-600 disabled:opacity-50"
          aria-label="Send message"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </section>
  )
}