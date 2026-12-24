import { useMemo, useState } from 'react';
import { Check, MessageCircle, Printer } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';
import { Button } from '../ui/Button';
import { GRMark } from '../brand/GRMark';
import { KineticText } from '../ui/KineticText';

function formatINR(num: number) {
  return `₹${num.toLocaleString('en-IN')}`;
}

export function PricingAndQuote() {
  const { lang, quotePreset, setQuotePreset, pushToast, scrollToId } = useStudio();
  const t = copy[lang].pricing;
  const plans = siteConfig.pricing.plans;
  const addons = siteConfig.pricing.addons;

  const [clientName, setClientName] = useState('');
  const [shopName, setShopName] = useState('');

  const selectedPlan = plans.find((p) => p.id === quotePreset.planId) ?? plans[1];

  const toggleAddon = (id: string) => {
    setQuotePreset((prev) => ({
      ...prev,
      addonIds: prev.addonIds.includes(id)
        ? prev.addonIds.filter((a) => a !== id)
        : [...prev.addonIds, id],
    }));
  };

  const calculation = useMemo(() => {
    const extraPages = Math.max(0, quotePreset.pages - selectedPlan.pagesIncluded);
    const extraPagesCost = extraPages * siteConfig.pricing.extraPageCost;
    const chosenAddons = addons.filter((a) => quotePreset.addonIds.includes(a.id));
    const addonsCost = chosenAddons.reduce((sum, a) => sum + a.price, 0);
    const addonDays = chosenAddons.reduce((sum, a) => sum + a.extraDays, 0);

    const total = selectedPlan.basePrice + extraPagesCost + addonsCost;
    const deposit = Math.round((total * siteConfig.pricing.depositPercent) / 100);
    const balance = total - deposit;
    const days = selectedPlan.deliveryDays + extraPages + addonDays;

    return { extraPages, extraPagesCost, chosenAddons, addonsCost, total, deposit, balance, days };
  }, [quotePreset, selectedPlan, addons]);

  const handlePrint = () => {
    window.print();
    pushToast('success', t.printBtn, lang === 'en' ? 'Choose "Save as PDF" in your print dialog.' : 'प्रिंट विकल्प में "Save as PDF" चुनें।');
  };

  const whatsappUrl = useMemo(() => {
    const lines = [
      `Namaste GR Stack & Strategy!`,
      clientName ? `Name: ${clientName}` : null,
      shopName ? `Business: ${shopName}` : null,
      `Plan: ${selectedPlan.name.en} (${quotePreset.pages} pages)`,
      calculation.chosenAddons.length
        ? `Add-ons: ${calculation.chosenAddons.map((a) => a.label.en).join(', ')}`
        : null,
      `Estimated Total: ${formatINR(calculation.total)} (50% start: ${formatINR(calculation.deposit)})`,
      `Timeline: ~${calculation.days} days`,
    ].filter(Boolean);
    return `https://wa.me/${siteConfig.brand.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  }, [clientName, shopName, selectedPlan, quotePreset.pages, calculation]);

  const todayFormatted = new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date());

  return (
    <>
      <section
        id="pricing"
        className="py-20 md:py-28"
        style={{ backgroundColor: 'var(--surface)', color: 'var(--ink)' }}
      >
        <div className="gr-container">
          <div className="mb-12 max-w-[680px]">
            <p className="mb-3 text-[14px] font-semibold uppercase tracking-widest opacity-75">
              {t.eyebrow}
            </p>
            <KineticText
              as="h2"
              text={t.heading}
              className="font-display text-[36px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[48px] md:text-[54px]"
            />
            <p className="mt-3 text-[18px]" style={{ color: 'var(--ink-muted)' }}>
              {t.sub}
            </p>
          </div>

          {/* 3 Transparent ₹ Plan Cards (Brand Kit p.17) */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {plans.map((plan) => {
              const active = quotePreset.planId === plan.id;
              const isOliveCard = plan.tone === 'olive';
              const cardClasses =
                plan.tone === 'olive'
                  ? 'bg-olive text-butter border-apricot'
                  : plan.tone === 'sage'
                  ? 'bg-sage text-deep-olive border-deep-olive/15'
                  : 'bg-butter text-deep-olive border-deep-olive/15';

              return (
                <article
                  key={plan.id}
                  className={`relative flex flex-col justify-between rounded-[24px] border-2 p-7 transition-transform duration-300 hover:-translate-y-1 ${cardClasses} ${
                    active ? 'ring-4 ring-apricot/75' : ''
                  }`}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="font-display text-[22px] font-semibold">{plan.name[lang]}</span>
                      {plan.recommended && (
                        <span className="rounded-full bg-terracotta px-3 py-1 text-[12px] font-semibold text-deep-olive">
                          {t.recommended}
                        </span>
                      )}
                    </div>
                    <p className="font-display text-[46px] font-semibold leading-none tracking-[-0.03em]">
                      {formatINR(plan.basePrice)}
                    </p>
                    <p className={`mt-2 text-[14px] ${isOliveCard ? 'text-butter/80' : 'text-soft-olive'}`}>
                      {t.oneTime} {formatINR(plan.yearlyUpkeep)} {t.yearWord}
                    </p>
                    <div className="my-5 flex flex-wrap gap-2 text-[13px] font-semibold">
                      <span className={`rounded-full px-3 py-1 ${isOliveCard ? 'bg-deep-olive text-butter' : 'bg-deep-olive/10 text-deep-olive'}`}>
                        {plan.pagesIncluded} {t.pagesWord}
                      </span>
                      <span className={`rounded-full px-3 py-1 ${isOliveCard ? 'bg-deep-olive text-butter' : 'bg-deep-olive/10 text-deep-olive'}`}>
                        {plan.freeChanges} {t.changesWord}
                      </span>
                    </div>
                    <ul className="space-y-3 border-t pt-5" style={{ borderColor: isOliveCard ? 'rgba(248,233,166,0.2)' : 'rgba(43,48,16,0.14)' }}>
                      {plan.features[lang].map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-[16px]">
                          <Check size={18} className="mt-0.5 shrink-0" strokeWidth={2.5} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <Button
                      className="w-full"
                      variant={isOliveCard ? 'primary' : 'dark'}
                      cursorLabel="Select"
                      onClick={() => {
                        setQuotePreset((prev) => ({
                          ...prev,
                          planId: plan.id,
                          pages: Math.max(plan.pagesIncluded, prev.pages),
                        }));
                        scrollToId('quote-builder');
                      }}
                    >
                      {t.getQuote}
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Interactive Live Quotation Slip Builder (matches Brand Kit p.33!) */}
          <div
            id="quote-builder"
            className="mt-12 overflow-hidden rounded-[24px] border-2 border-deep-olive bg-butter text-deep-olive shadow-[0_28px_64px_-22px_rgba(24,28,8,0.45)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 bg-deep-olive px-6 py-4 text-butter sm:px-8">
              <div>
                <h3 className="font-display text-[24px] font-semibold sm:text-[28px]">{t.builderTitle}</h3>
                <p className="text-[14px] text-butter/75">{t.builderSub}</p>
              </div>
              <div className="hidden sm:block">
                <GRMark width={82} color="#F8E9A6" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
              {/* Controls */}
              <div className="space-y-6 lg:col-span-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-[14px] font-semibold text-deep-olive">{t.clientLabel}</span>
                    <input
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={t.clientPlaceholder}
                      className="gr-focus-on-light w-full rounded-[12px] border-2 border-line bg-white px-4 py-3 text-[16px] text-deep-olive placeholder:text-soft-olive/60"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-[14px] font-semibold text-deep-olive">{t.shopLabel}</span>
                    <input
                      type="text"
                      value={shopName}
                      onChange={(e) => setShopName(e.target.value)}
                      placeholder={t.shopPlaceholder}
                      className="gr-focus-on-light w-full rounded-[12px] border-2 border-line bg-white px-4 py-3 text-[16px] text-deep-olive placeholder:text-soft-olive/60"
                    />
                  </label>
                </div>

                {/* Page count slider */}
                <div className="rounded-[16px] border border-line bg-white/75 p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[15px] font-semibold">{t.pagesSlider}</span>
                    <span className="rounded-full bg-olive px-3 py-0.5 font-display text-[15px] font-semibold text-butter">
                      {quotePreset.pages} {t.pagesWord}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={20}
                    value={quotePreset.pages}
                    onChange={(e) => setQuotePreset((prev) => ({ ...prev, pages: Number(e.target.value) }))}
                    aria-label={t.pagesSlider}
                    className="gr-range w-full"
                  />
                  {calculation.extraPages > 0 && (
                    <p className="mt-2 text-[13px] font-medium text-soft-olive">
                      +{calculation.extraPages} extra {t.pagesWord} × {formatINR(siteConfig.pricing.extraPageCost)} = {formatINR(calculation.extraPagesCost)}
                    </p>
                  )}
                </div>

                {/* Add-ons grid */}
                <div>
                  <p className="mb-3 text-[15px] font-semibold">{t.addonsTitle}</p>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {addons.map((addon) => {
                      const checked = quotePreset.addonIds.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddon(addon.id)}
                          aria-pressed={checked}
                          className={`gr-focus-on-light flex items-start gap-3 rounded-[14px] border-2 p-3.5 text-left transition ${
                            checked
                              ? 'border-olive bg-sage/55 text-deep-olive'
                              : 'border-line bg-white/70 text-deep-olive hover:border-olive/50'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] border-2 ${
                              checked ? 'border-olive bg-olive text-butter' : 'border-deep-olive/35 bg-white'
                            }`}
                          >
                            {checked && <Check size={13} strokeWidth={3} />}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="flex items-baseline justify-between gap-2 text-[15px] font-semibold">
                              <span>{addon.label[lang]}</span>
                              <span className="shrink-0 text-[13px] text-olive">+{formatINR(addon.price)}</span>
                            </span>
                            <span className="mt-0.5 block text-[13px] leading-snug text-soft-olive">
                              {addon.description[lang]}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Live Slip Summary */}
              <div className="flex flex-col justify-between rounded-[20px] border-2 border-deep-olive bg-white p-6 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between border-b border-line pb-3">
                    <span className="font-display text-[20px] font-semibold text-olive">{t.slipTitle}</span>
                    <span className="text-[13px] font-medium text-soft-olive">{todayFormatted}</span>
                  </div>

                  <div className="mt-4 space-y-2.5 text-[15px]">
                    <div className="flex justify-between">
                      <span>{selectedPlan.name[lang]}</span>
                      <span className="font-semibold">{formatINR(selectedPlan.basePrice)}</span>
                    </div>
                    {calculation.extraPagesCost > 0 && (
                      <div className="flex justify-between text-soft-olive">
                        <span>+{calculation.extraPages} {t.pagesWord}</span>
                        <span>{formatINR(calculation.extraPagesCost)}</span>
                      </div>
                    )}
                    {calculation.chosenAddons.map((a) => (
                      <div key={a.id} className="flex justify-between text-soft-olive">
                        <span>{a.label[lang]}</span>
                        <span>{formatINR(a.price)}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 border-t-2 border-deep-olive pt-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[15px] font-semibold">{t.totalLabel}</span>
                      <span className="font-display text-[38px] font-semibold leading-none text-deep-olive">
                        {formatINR(calculation.total)}
                      </span>
                    </div>
                    <p className="mt-2 rounded-[12px] bg-butter p-3 text-[14px] font-medium text-deep-olive">
                      <strong>{formatINR(calculation.deposit)}</strong> {t.depositLabel} ({formatINR(calculation.balance)}).
                    </p>
                    <p className="mt-2.5 text-[14px] text-soft-olive">
                      {t.timelineLabel}: <strong>~{calculation.days} {t.daysWord}</strong>
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <Button className="w-full" variant="olive" onClick={handlePrint} cursorLabel="PDF">
                    <Printer size={18} />
                    {t.printBtn}
                  </Button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="Chat"
                    className="gr-focus-on-light inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-deep-olive bg-sage px-6 py-3 text-[16px] font-semibold text-deep-olive transition hover:bg-apricot"
                  >
                    <MessageCircle size={18} />
                    {t.whatsappBtn}
                  </a>
                  <p className="text-center text-[12px] text-soft-olive">{t.slipValidNote}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* === Dedicated Printable Brand Kit Quotation Slip (@media print only, PDF p.33) === */}
      <div id="gr-print-quotation">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #4A5320', paddingBottom: '20px' }}>
          <div>
            <p style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '36px', fontWeight: 700, color: '#4A5320', margin: 0 }}>
              {t.slipTitle}
            </p>
            <p style={{ margin: '6px 0 0', fontSize: '14px', color: '#565A36' }}>
              {siteConfig.brand.name} · {siteConfig.brand.location.en} · {siteConfig.brand.handle}
            </p>
          </div>
          <GRMark width={110} color="#4A5320" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '24px', fontSize: '14px' }}>
          <div>
            <p style={{ fontWeight: 700, color: '#4A5320', margin: '0 0 4px' }}>{t.slipFor}:</p>
            <p style={{ margin: 0, fontWeight: 600 }}>{clientName || 'Client Name'}</p>
            <p style={{ margin: '2px 0 0', color: '#565A36' }}>{shopName || 'Jhansi Local Business'}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ margin: 0 }}><strong>Date:</strong> {todayFormatted}</p>
            <p style={{ margin: '2px 0 0' }}><strong>Timeline:</strong> ~{calculation.days} days</p>
            <p style={{ margin: '2px 0 0' }}><strong>Contact:</strong> {siteConfig.brand.phoneDisplay}</p>
          </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '28px', fontSize: '14px' }}>
          <thead>
            <tr style={{ backgroundColor: '#4A5320', color: '#F8E9A6' }}>
              <th style={{ textAlign: 'left', padding: '12px 14px' }}>Work</th>
              <th style={{ textAlign: 'right', padding: '12px 14px' }}>Price</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid #E2CF80' }}>
              <td style={{ padding: '12px 14px' }}><strong>{selectedPlan.name.en}</strong> ({selectedPlan.pagesIncluded} pages included)</td>
              <td style={{ textAlign: 'right', padding: '12px 14px' }}>{formatINR(selectedPlan.basePrice)}</td>
            </tr>
            {calculation.extraPagesCost > 0 && (
              <tr style={{ borderBottom: '1px solid #E2CF80' }}>
                <td style={{ padding: '12px 14px' }}>Extra pages ({calculation.extraPages} × {formatINR(siteConfig.pricing.extraPageCost)})</td>
                <td style={{ textAlign: 'right', padding: '12px 14px' }}>{formatINR(calculation.extraPagesCost)}</td>
              </tr>
            )}
            {calculation.chosenAddons.map((a) => (
              <tr key={a.id} style={{ borderBottom: '1px solid #E2CF80' }}>
                <td style={{ padding: '12px 14px' }}>{a.label.en} — {a.description.en}</td>
                <td style={{ textAlign: 'right', padding: '12px 14px' }}>{formatINR(a.price)}</td>
              </tr>
            ))}
            <tr style={{ backgroundColor: '#2B3010', color: '#F8E9A6', fontWeight: 700, fontSize: '16px' }}>
              <td style={{ padding: '14px' }}>Estimated Total</td>
              <td style={{ textAlign: 'right', padding: '14px' }}>{formatINR(calculation.total)}</td>
            </tr>
          </tbody>
        </table>

        <div style={{ marginTop: '24px', fontSize: '13px', color: '#2B3010' }}>
          <p style={{ margin: '0 0 6px' }}><strong>{t.slipPayment}:</strong> {siteConfig.pricing.depositPercent}% ({formatINR(calculation.deposit)}) to start, remaining {formatINR(calculation.balance)} before launch.</p>
          <p style={{ margin: '0 0 6px' }}><strong>Yearly upkeep &amp; hosting:</strong> {formatINR(selectedPlan.yearlyUpkeep)}/year (includes {selectedPlan.freeChanges} free edits).</p>
          <p style={{ margin: '12px 0 0', color: '#565A36' }}>{t.slipValidNote}</p>
        </div>

        <div style={{ marginTop: '40px', paddingTop: '14px', borderTop: '1px solid #4A5320', display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#4A5320' }}>
          <span>{siteConfig.brand.tagline.en}</span>
          <span>{siteConfig.teamLead.name} · {siteConfig.teamLead.role.en} · {siteConfig.brand.email}</span>
        </div>
      </div>
    </>
  );
}
