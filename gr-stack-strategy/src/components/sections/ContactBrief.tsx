import { useState, type FormEvent } from 'react';
import { Check, MapPin, Phone, Mail, Instagram } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';
import { Button } from '../ui/Button';
import { KineticText } from '../ui/KineticText';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactBrief() {
  const { lang, setLang, pushToast } = useStudio();
  const t = copy[lang].contact;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [needs, setNeeds] = useState<string[]>(['orders', 'whatsapp']);
  const [projectType, setProjectType] = useState<'new' | 'fix'>('new');
  const [details, setDetails] = useState('');
  const [updates, setUpdates] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const emailInvalid = emailTouched && email.length > 0 && !EMAIL_RE.test(email.trim());

  const toggleNeed = (id: string) => {
    setNeeds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setEmailTouched(true);
    if (!name.trim() || !EMAIL_RE.test(email.trim())) {
      pushToast('error', t.errTitle, t.errMsg);
      return;
    }
    setSubmitted(true);
    pushToast('success', t.sentTitle, t.sentMsg);
  };

  const handleHindiToggle = () => {
    const next = lang === 'en' ? 'hi' : 'en';
    setLang(next);
    pushToast(
      'warning',
      next === 'hi' ? 'हिंदी मोड चालू' : 'English mode on',
      next === 'hi' ? 'पूरी वेबसाइट अब हिंदी में है।' : 'The entire preview is now in English.'
    );
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-28"
      style={{ backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
    >
      <div className="gr-container grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left info column */}
        <div className="space-y-6 lg:col-span-5">
          <div>
            <p className="mb-3 text-[14px] font-semibold uppercase tracking-widest opacity-75">
              {t.eyebrow}
            </p>
            <KineticText
              as="h2"
              text={t.heading}
              className="font-display text-[36px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[48px]"
            />
            <p className="mt-4 text-[18px] leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              {t.sub}
            </p>
          </div>

          <div className="space-y-3 rounded-[24px] border border-butter/20 bg-deep-olive p-6 text-butter">
            <p className="font-display text-[20px] font-semibold text-apricot">{t.callTitle}</p>
            <a
              href={`tel:${siteConfig.brand.phoneHref}`}
              className="flex items-center gap-3 rounded-[12px] p-2 transition hover:bg-butter/10"
            >
              <Phone size={18} className="text-sage" />
              <span className="text-[16px] font-medium">{siteConfig.brand.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${siteConfig.brand.email}`}
              className="flex items-center gap-3 rounded-[12px] p-2 transition hover:bg-butter/10"
            >
              <Mail size={18} className="text-sage" />
              <span className="text-[16px] font-medium">{siteConfig.brand.email}</span>
            </a>
            <div className="flex items-center gap-3 rounded-[12px] p-2">
              <MapPin size={18} className="text-sage" />
              <span className="text-[16px] font-medium">{siteConfig.brand.location[lang]}</span>
            </div>
            <div className="flex items-center gap-3 rounded-[12px] p-2">
              <Instagram size={18} className="text-sage" />
              <span className="text-[16px] font-medium">{siteConfig.brand.handle}</span>
            </div>
          </div>
        </div>

        {/* Right Form Card (exact Brand Kit p.16 styling on Butter!) */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-[24px] border-2 border-deep-olive bg-butter p-6 text-deep-olive shadow-[0_28px_60px_-20px_rgba(24,28,8,0.45)] sm:p-8 lg:col-span-7"
        >
          {submitted ? (
            <div className="space-y-4 py-10 text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-olive text-butter">
                <Check size={32} strokeWidth={2.8} />
              </span>
              <h3 className="font-display text-[30px] font-semibold text-deep-olive">{t.sentTitle}</h3>
              <p className="mx-auto max-w-[380px] text-[17px] text-soft-olive">{t.sentMsg}</p>
              <Button variant="olive" type="button" onClick={() => setSubmitted(false)}>
                Send another message
              </Button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[14px] font-semibold">{t.nameLabel}</span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="gr-focus-on-light w-full rounded-[12px] border-2 border-line bg-white px-4 py-3 text-[16px] text-deep-olive placeholder:text-soft-olive/60 focus:border-olive"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-[14px] font-semibold">{t.phoneLabel}</span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="gr-focus-on-light w-full rounded-[12px] border-2 border-line bg-white px-4 py-3 text-[16px] text-deep-olive placeholder:text-soft-olive/60 focus:border-olive"
                  />
                  <span className="mt-1 block text-[13px] text-soft-olive">{t.phoneHint}</span>
                </label>
              </div>

              {/* Email field with strict Alert Red #A3301B validation ONLY */}
              <label className="block">
                <span className="mb-1.5 block text-[14px] font-semibold">{t.emailLabel}</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setEmailTouched(true)}
                  placeholder="name@gmail.com"
                  aria-invalid={emailInvalid}
                  className={`gr-focus-on-light w-full rounded-[12px] border-2 bg-white px-4 py-3 text-[16px] text-deep-olive placeholder:text-soft-olive/60 ${
                    emailInvalid ? 'border-alert-red' : 'border-line focus:border-olive'
                  }`}
                />
                {emailInvalid && (
                  <span className="mt-1.5 block text-[14px] font-medium text-alert-red" role="alert">
                    {t.emailError}
                  </span>
                )}
              </label>

              {/* Checkboxes */}
              <div>
                <p className="mb-2.5 text-[14px] font-semibold">{t.needLabel}</p>
                <div className="flex flex-wrap gap-2.5">
                  {t.needOptions.map((opt) => {
                    const checked = needs.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggleNeed(opt.id)}
                        aria-pressed={checked}
                        className={`gr-focus-on-light inline-flex items-center gap-2 rounded-[12px] border-2 px-3.5 py-2.5 text-[15px] font-medium transition ${
                          checked ? 'border-olive bg-olive text-butter' : 'border-line bg-white text-deep-olive'
                        }`}
                      >
                        <span className={`flex h-4 w-4 items-center justify-center rounded-[4px] border ${checked ? 'border-butter bg-butter text-olive' : 'border-deep-olive/40'}`}>
                          {checked && <Check size={12} strokeWidth={3} />}
                        </span>
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Radios */}
              <div>
                <p className="mb-2.5 text-[14px] font-semibold">{t.typeLabel}</p>
                <div className="flex flex-wrap gap-3">
                  {(
                    [
                      { id: 'new', label: t.typeNew },
                      { id: 'fix', label: t.typeFix },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setProjectType(opt.id)}
                      className={`gr-focus-on-light inline-flex items-center gap-2.5 rounded-full border-2 px-4 py-2 text-[15px] font-medium transition ${
                        projectType === opt.id
                          ? 'border-olive bg-sage text-deep-olive'
                          : 'border-line bg-white text-deep-olive'
                      }`}
                    >
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                          projectType === opt.id ? 'border-olive' : 'border-deep-olive/40'
                        }`}
                      >
                        {projectType === opt.id && <span className="h-2 w-2 rounded-full bg-olive" />}
                      </span>
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Details */}
              <label className="block">
                <span className="mb-1.5 block text-[14px] font-semibold">{t.detailsLabel}</span>
                <textarea
                  rows={3}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder={t.detailsPlaceholder}
                  className="gr-focus-on-light w-full rounded-[12px] border-2 border-line bg-white px-4 py-3 text-[16px] text-deep-olive placeholder:text-soft-olive/60 focus:border-olive"
                />
              </label>

              {/* Toggle switches matching PDF p.16 */}
              <div className="flex flex-col gap-3 rounded-[14px] bg-white/65 p-4 sm:flex-row sm:items-center sm:justify-between">
                <label className="flex cursor-pointer items-center gap-3 text-[15px] font-medium">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={updates}
                    onClick={() => setUpdates((v) => !v)}
                    className={`relative h-6 w-11 rounded-full transition-colors ${updates ? 'bg-olive' : 'bg-deep-olive/20'}`}
                  >
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-butter transition-transform ${updates ? 'left-[22px]' : 'left-0.5'}`} />
                  </button>
                  {t.updatesToggle}
                </label>

                <label className="flex cursor-pointer items-center gap-3 text-[15px] font-medium">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={lang === 'hi'}
                    onClick={handleHindiToggle}
                    className={`relative h-6 w-11 rounded-full transition-colors ${lang === 'hi' ? 'bg-terracotta' : 'bg-deep-olive/20'}`}
                  >
                    <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-deep-olive transition-transform ${lang === 'hi' ? 'left-[22px]' : 'left-0.5'}`} />
                  </button>
                  {t.hindiToggle}
                </label>
              </div>

              <Button type="submit" size="lg" variant="olive" className="w-full" cursorLabel="Send">
                {t.sendBtn}
              </Button>
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
