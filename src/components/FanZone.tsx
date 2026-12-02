import { useState, type FormEvent } from 'react';
import { CheckCircle2, Heart, HelpCircle, MessageSquarePlus, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/raphinha';
import type { Lang } from '../i18n/translations';
import { TRANSLATIONS } from '../i18n/translations';
import { isSupabaseConfigured, type FanMessage } from '../lib/supabase';
import { CustomSelect } from './CustomSelect';

interface FanZoneProps {
  lang: Lang;
  messages: FanMessage[];
  onPostMessage: (input: Omit<FanMessage, 'id' | 'likes' | 'created_at'>) => Promise<void>;
  onLikeMessage: (id: string, currentLikes: number) => Promise<void>;
}

const COUNTRY_OPTIONS = [
  { value: 'ESP', label: 'España / Catalunya' },
  { value: 'BRA', label: 'Brasil' },
  { value: 'LATAM', label: 'Latinoamérica' },
  { value: 'USA', label: 'USA / Canada' },
  { value: 'EUR', label: 'Rest of Europe' },
  { value: 'INT', label: 'Global Culer' },
];

const TAG_OPTIONS: Array<{ value: FanMessage['tag']; label: string }> = [
  { value: 'culer', label: '#Culer11' },
  { value: 'capitan', label: '#Capitan' },
  { value: 'brasil', label: '#Brasil' },
  { value: 'hattrick', label: '#HatTrick' },
];

export function FanZone({ lang, messages, onPostMessage, onLikeMessage }: FanZoneProps) {
  const t = TRANSLATIONS[lang].fanzone;

  // Quiz state
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  // Wall form state
  const [author, setAuthor] = useState('');
  const [country, setCountry] = useState('ESP');
  const [tag, setTag] = useState<FanMessage['tag']>('culer');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const currentQ = QUIZ_QUESTIONS[qIndex];
  const options = lang === 'es' ? currentQ.optionsEs : currentQ.optionsEn;

  function handleSelectOption(idx: number) {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === currentQ.correctIndex) {
      setScore((s) => s + 1);
    }
  }

  function handleNextQuestion() {
    if (qIndex + 1 >= QUIZ_QUESTIONS.length) {
      setFinished(true);
    } else {
      setQIndex((i) => i + 1);
      setSelectedOpt(null);
    }
  }

  function handleRestartQuiz() {
    setQIndex(0);
    setSelectedOpt(null);
    setScore(0);
    setFinished(false);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setFormError(null);
    setFormSuccess(null);

    const cleanAuthor = author.trim();
    const cleanMsg = message.trim();

    if (cleanAuthor.length < 2 || cleanAuthor.length > 40) {
      setFormError(t.errAuthor);
      return;
    }
    if (cleanMsg.length < 3 || cleanMsg.length > 280) {
      setFormError(t.errMessage);
      return;
    }

    setSubmitting(true);
    try {
      await onPostMessage({
        author: cleanAuthor,
        country,
        tag,
        message: cleanMsg,
      });
      setAuthor('');
      setMessage('');
      setFormSuccess(t.successMsg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="fanzone" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <div className="border-l-2 border-[#A50044] pl-3 mb-2">
            <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#EDBB00]">
              {t.eyebrow}
            </span>
          </div>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#F4F6FB]">
            {t.title}
          </h2>
        </div>

        <span
          className={`inline-flex items-center gap-2 px-3 py-1.5 border-l-2 bg-[#0D1224] font-mono-tech text-[11px] uppercase tracking-wider rounded-xs ${
            isSupabaseConfigured
              ? 'border-[#10B981] text-[#10B981]'
              : 'border-[#EDBB00] text-[#EDBB00]'
          }`}
        >
          [{isSupabaseConfigured ? t.modeLive : t.modeLocal}]
        </span>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        {/* Quiz */}
        <div className="lg:col-span-5 bg-[#0D1224] border border-[#1E294A] p-5 sm:p-6 rounded-xs h-fit">
          <div className="flex items-center justify-between pb-3 mb-5 border-b border-[#1E294A]">
            <div className="flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-[#EDBB00]" />
              <h3 className="font-display font-bold text-lg text-[#F4F6FB]">{t.quizTitle}</h3>
            </div>
            <span className="font-mono-tech text-xs text-[#EDBB00]">
              {t.quizScore}: {score}/{QUIZ_QUESTIONS.length}
            </span>
          </div>

          {!finished ? (
            <div className="space-y-4">
              <span className="font-mono-tech text-[11px] text-[#94A3B8]">
                0{qIndex + 1} / 0{QUIZ_QUESTIONS.length}
              </span>
              <p className="font-medium text-base text-[#F4F6FB] leading-snug">
                {lang === 'es' ? currentQ.questionEs : currentQ.questionEn}
              </p>

              <div className="space-y-2.5">
                {options.map((opt, idx) => {
                  const answered = selectedOpt !== null;
                  const isCorrect = idx === currentQ.correctIndex;
                  const isPicked = idx === selectedOpt;

                  let style =
                    'bg-[#070913] border-[#1E294A] text-[#F4F6FB] hover:border-[#004D98]';
                  if (answered && isCorrect) {
                    style = 'bg-[#10B981]/15 border-[#10B981] text-[#10B981]';
                  } else if (answered && isPicked && !isCorrect) {
                    style = 'bg-[#EF4444]/15 border-[#EF4444] text-[#EF4444]';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 border rounded-xs text-sm text-left transition-all duration-200 cursor-pointer ${style}`}
                    >
                      <span>{opt}</span>
                      {answered && isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                      {answered && isPicked && !isCorrect && <XCircle className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="pt-3 border-t border-[#1E294A] space-y-3">
                  <p className="text-xs text-[#CBD5E1] leading-relaxed">
                    {lang === 'es' ? currentQ.factEs : currentQ.factEn}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="w-full py-2.5 bg-[#A50044] hover:bg-[#D91B5C] text-white text-xs font-mono-tech uppercase tracking-wider rounded-xs transition-colors cursor-pointer"
                  >
                    {t.quizNext}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6 space-y-4">
              <p className="font-display font-extrabold text-4xl text-[#EDBB00]">
                {score} / {QUIZ_QUESTIONS.length}
              </p>
              <p className="text-sm text-[#94A3B8]">
                {lang === 'es'
                  ? 'Quiz completado. ¡Puro ADN Blaugrana #11!'
                  : 'Quiz complete. Pure Blaugrana #11 DNA!'}
              </p>
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#131B33] hover:bg-[#004D98] border border-[#1E294A] text-xs font-mono-tech uppercase tracking-wider text-[#F4F6FB] rounded-xs transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.quizRestart}</span>
              </button>
            </div>
          )}
        </div>

        {/* Support Wall */}
        <div className="lg:col-span-7 space-y-6">
          <form
            noValidate
            onSubmit={handleSubmit}
            className="bg-[#0D1224] border border-[#1E294A] p-5 sm:p-6 rounded-xs space-y-4"
          >
            <div className="flex items-center gap-2 pb-3 border-b border-[#1E294A]">
              <MessageSquarePlus className="w-4 h-4 text-[#A50044]" />
              <h3 className="font-display font-bold text-lg text-[#F4F6FB]">{t.wallTitle}</h3>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <div>
                <label
                  htmlFor="fan-author"
                  className="block text-[11px] font-mono-tech uppercase tracking-widest text-[#94A3B8] mb-1.5"
                >
                  {t.authorLabel}
                </label>
                <input
                  id="fan-author"
                  type="text"
                  maxLength={40}
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder={t.authorPlaceholder}
                  className="w-full px-3.5 py-2.5 bg-[#070913] border border-[#1E294A] focus:border-[#A50044] focus:outline-none text-sm text-[#F4F6FB] placeholder:text-[#64748B] rounded-xs transition-colors"
                />
              </div>

              <CustomSelect
                label={t.countryLabel}
                value={country}
                onChange={setCountry}
                options={COUNTRY_OPTIONS}
              />

              <CustomSelect
                label={t.tagLabel}
                value={tag}
                onChange={(val) => setTag(val as FanMessage['tag'])}
                options={TAG_OPTIONS}
              />
            </div>

            <div>
              <label
                htmlFor="fan-message"
                className="block text-[11px] font-mono-tech uppercase tracking-widest text-[#94A3B8] mb-1.5"
              >
                {t.messageLabel}
              </label>
              <textarea
                id="fan-message"
                rows={3}
                maxLength={280}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.messagePlaceholder}
                className="w-full px-3.5 py-2.5 bg-[#070913] border border-[#1E294A] focus:border-[#A50044] focus:outline-none text-sm text-[#F4F6FB] placeholder:text-[#64748B] rounded-xs transition-colors resize-none"
              />
            </div>

            {formError && (
              <p className="text-xs font-mono-tech text-[#EF4444] border-l-2 border-[#EF4444] pl-3 py-1 bg-[#EF4444]/10">
                {formError}
              </p>
            )}
            {formSuccess && (
              <p className="text-xs font-mono-tech text-[#10B981] border-l-2 border-[#10B981] pl-3 py-1 bg-[#10B981]/10">
                {formSuccess}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 bg-[#A50044] hover:bg-[#D91B5C] disabled:opacity-60 text-white text-xs font-mono-tech uppercase tracking-wider rounded-xs transition-colors cursor-pointer"
            >
              {t.submitBtn}
            </button>
          </form>

          <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
            {messages.map((m) => (
              <article
                key={m.id}
                className="bg-[#0D1224] border border-[#1E294A] p-4 rounded-xs space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-display font-bold text-sm text-[#F4F6FB]">
                      {m.author}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#94A3B8] border border-[#1E294A] px-1.5 py-0.5 rounded-xs">
                      {m.country}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#EDBB00] border-l-2 border-[#A50044] pl-1.5 uppercase">
                      #{m.tag}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onLikeMessage(m.id, m.likes)}
                    className="inline-flex items-center gap-1 font-mono-tech text-xs text-[#94A3B8] hover:text-[#D91B5C] transition-colors cursor-pointer"
                  >
                    <Heart className="w-3.5 h-3.5" />
                    <span>{m.likes}</span>
                  </button>
                </div>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">{m.message}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
