import { useEffect, useState, type MouseEvent } from 'react';
import { Monitor, Smartphone, Volume2, Square, Send } from 'lucide-react';
import { IconApp, IconChatbot, IconVoiceBot, IconWebsite } from '../brand/GRIcons';
import { KineticText } from '../ui/KineticText';
import { useStudio } from '../../context/StudioContext';
import { copy } from '../../i18n/translations';

const SAMPLE_ORDERS = [
  { id: '#104', name: 'Meera S.', item: '2kg Kaju Box', status: 'Done', tone: 'bg-sage text-deep-olive' },
  { id: '#105', name: 'Rohan G.', item: 'Frame Repair', status: 'In progress', tone: 'bg-apricot text-deep-olive' },
  { id: '#106', name: 'Anjali K.', item: 'Gift Hamper', status: 'New', tone: 'bg-terracotta text-deep-olive' },
  { id: '#107', name: 'Deepak P.', item: 'Dental Check', status: 'Live', tone: 'bg-olive text-butter' },
];

export function ServicesBento() {
  const { lang, theme } = useStudio();
  const t = copy[lang].bento;

  // Interactive Widget 1: Viewport Slider (Desktop <-> Phone)
  const [vw, setVw] = useState(86);

  // Interactive Widget 2: Live rotating order highlight
  const [activeOrder, setActiveOrder] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveOrder((prev) => (prev + 1) % SAMPLE_ORDERS.length);
    }, 2200);
    return () => window.clearInterval(id);
  }, []);

  // Interactive Widget 3: AI Voice Bot waveform simulator
  const [playingVoice, setPlayingVoice] = useState(false);

  // Interactive Widget 4: Quick-reply WhatsApp chat demo
  const [chatPick, setChatPick] = useState<0 | 1 | 2>(0);
  const chatPairs = [
    { q: t.chatPrompt1, a: t.chatReply1 },
    { q: t.chatPrompt2, a: t.chatReply2 },
    { q: t.chatPrompt3, a: t.chatReply3 },
  ];

  // Radial hover spotlight coordinates
  const trackSpot = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="services"
      className="py-20 md:py-28"
      style={{ backgroundColor: theme === 'butter' ? '#4A5320' : '#F8E9A6', color: theme === 'butter' ? '#F8E9A6' : '#2B3010' }}
    >
      <div className="gr-container">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[680px]">
            <p className="mb-3 text-[14px] font-semibold uppercase tracking-widest opacity-75">
              {t.eyebrow}
            </p>
            <KineticText
              as="h2"
              text={t.heading}
              className="font-display text-[36px] font-semibold leading-[1.08] tracking-[-0.025em] sm:text-[48px] md:text-[54px]"
            />
          </div>
          <p className="max-w-[380px] text-[17px] opacity-85">{t.subheading}</p>
        </div>

        {/* Asymmetric 12-col Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: Websites (col-span-7) with draggable viewport slider */}
          <article
            onMouseMove={trackSpot}
            className="gr-spotlight-card gr-spotlight-light flex flex-col justify-between rounded-[24px] border-2 border-deep-olive/15 bg-sage p-6 text-deep-olive shadow-[0_18px_40px_-24px_rgba(43,48,16,0.35)] sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="mb-5 flex items-center justify-between">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-deep-olive text-butter">
                  <IconWebsite size={24} />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-deep-olive/10 px-3 py-1 text-[13px] font-semibold">
                  {vw >= 62 ? <Monitor size={14} /> : <Smartphone size={14} />}
                  {vw >= 62 ? 'Laptop' : 'Phone'} · {Math.round(vw * 12)}px
                </span>
              </div>
              <h3 className="font-display text-[28px] font-semibold tracking-tight sm:text-[32px]">{t.webTitle}</h3>
              <p className="mt-2 max-w-[520px] text-[17px] text-deep-olive/85">{t.webDesc}</p>
            </div>

            {/* Live mini browser resizing inside the card */}
            <div className="mt-6 rounded-[18px] bg-deep-olive/10 p-4">
              <div className="mx-auto overflow-hidden rounded-[14px] border-2 border-deep-olive bg-butter transition-[width] duration-150" style={{ width: `${vw}%`, minWidth: '46%' }}>
                <div className="flex items-center gap-1.5 bg-deep-olive px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-terracotta" />
                  <span className="h-2 w-2 rounded-full bg-apricot" />
                  <span className="h-2 w-2 rounded-full bg-sage" />
                </div>
                <div className={`grid gap-2 p-3 ${vw < 62 ? 'grid-cols-1' : 'grid-cols-3'}`}>
                  <div className={`rounded-[10px] bg-olive p-3 text-butter ${vw < 62 ? '' : 'col-span-2'}`}>
                    <p className="font-display text-[14px] font-semibold leading-tight">Sadar Shop</p>
                    <p className="mt-1 text-[11px] opacity-85">Open all night</p>
                  </div>
                  <div className="rounded-[10px] bg-terracotta p-3 text-deep-olive">
                    <p className="text-[11px] font-semibold">WhatsApp</p>
                    <p className="mt-1 text-[11px]">Order now →</p>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <span className="text-[13px] font-semibold">{t.webHint}</span>
                <input
                  type="range"
                  min={46}
                  max={100}
                  value={vw}
                  onChange={(e) => setVw(Number(e.target.value))}
                  aria-label={t.webHint}
                  className="gr-range flex-1"
                />
              </div>
            </div>
          </article>

          {/* Card 2: Apps & CRM (col-span-5) with live cycling order board */}
          <article
            onMouseMove={trackSpot}
            className="gr-spotlight-card flex flex-col justify-between rounded-[24px] border-2 border-deep-olive/15 bg-olive p-6 text-butter shadow-[0_18px_40px_-24px_rgba(43,48,16,0.45)] sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-butter text-deep-olive">
                <IconApp size={24} />
              </span>
              <h3 className="font-display text-[28px] font-semibold tracking-tight sm:text-[32px]">{t.appTitle}</h3>
              <p className="mt-2 text-[17px] text-butter/85">{t.appDesc}</p>
            </div>

            <div className="mt-6 space-y-2.5">
              {SAMPLE_ORDERS.map((order, i) => {
                const isActive = i === activeOrder;
                return (
                  <div
                    key={order.id}
                    className={`flex items-center justify-between gap-2 rounded-[14px] border px-3.5 py-2.5 transition-all duration-300 ${
                      isActive ? 'scale-[1.02] border-apricot bg-deep-olive' : 'border-butter/15 bg-deep-olive/45 opacity-80'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-semibold text-butter">
                        {order.id} · {order.name}
                      </p>
                      <p className="truncate text-[12px] text-butter/75">{order.item}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] font-semibold ${order.tone}`}>
                      {order.status}
                    </span>
                  </div>
                );
              })}
            </div>
          </article>

          {/* Card 3: AI Voice Bots (col-span-5) with animated waveform simulator */}
          <article
            onMouseMove={trackSpot}
            className="gr-spotlight-card gr-spotlight-light flex flex-col justify-between rounded-[24px] border-2 border-deep-olive/15 bg-terracotta p-6 text-deep-olive shadow-[0_18px_40px_-24px_rgba(43,48,16,0.35)] sm:p-8 lg:col-span-5"
          >
            <div>
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-deep-olive text-butter">
                <IconVoiceBot size={24} />
              </span>
              <h3 className="font-display text-[28px] font-semibold tracking-tight sm:text-[32px]">{t.voiceTitle}</h3>
              <p className="mt-2 text-[17px] text-deep-olive/90">{t.voiceDesc}</p>
            </div>

            <div className="mt-6 rounded-[18px] bg-butter p-4 text-deep-olive">
              <div className="flex h-14 items-center justify-center gap-1.5" aria-hidden="true">
                {Array.from({ length: 18 }).map((_, i) => (
                  <span
                    key={i}
                    className={`w-1.5 rounded-full bg-olive transition-all ${playingVoice ? 'gr-wave-bar' : 'h-3 opacity-45'}`}
                    style={{
                      height: playingVoice ? `${22 + ((i * 19) % 32)}px` : '12px',
                      animationDelay: `${i * 0.08}s`,
                    }}
                  />
                ))}
              </div>
              <p className="mt-3 text-center text-[14px] font-medium text-deep-olive/85">
                {playingVoice ? t.voiceSample : lang === 'en' ? 'Tap below to preview a Hindi/English call.' : 'कॉल डेमो देखने के लिए नीचे टैप करें।'}
              </p>
              <button
                type="button"
                onClick={() => setPlayingVoice((v) => !v)}
                data-cursor={playingVoice ? 'Stop' : 'Play'}
                className="gr-focus-on-light mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-deep-olive py-2.5 text-[15px] font-semibold text-butter transition hover:bg-olive"
              >
                {playingVoice ? <Square size={15} /> : <Volume2 size={16} />}
                {playingVoice ? t.voiceStop : t.voicePlay}
              </button>
            </div>
          </article>

          {/* Card 4: WhatsApp & Web Chatbot (col-span-7) with clickable quick replies */}
          <article
            onMouseMove={trackSpot}
            className="gr-spotlight-card gr-spotlight-light flex flex-col justify-between rounded-[24px] border-2 border-deep-olive/15 bg-apricot p-6 text-deep-olive shadow-[0_18px_40px_-24px_rgba(43,48,16,0.35)] sm:p-8 lg:col-span-7"
          >
            <div>
              <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[14px] bg-deep-olive text-butter">
                <IconChatbot size={24} />
              </span>
              <h3 className="font-display text-[28px] font-semibold tracking-tight sm:text-[32px]">{t.chatTitle}</h3>
              <p className="mt-2 max-w-[520px] text-[17px] text-deep-olive/90">{t.chatDesc}</p>
            </div>

            <div className="mt-6 rounded-[18px] bg-deep-olive p-5 text-butter">
              <div className="mb-3 flex flex-wrap gap-2">
                {chatPairs.map((pair, idx) => (
                  <button
                    key={pair.q}
                    type="button"
                    onClick={() => setChatPick(idx as 0 | 1 | 2)}
                    data-cursor="Ask"
                    className={`gr-focus-on-dark rounded-full px-3.5 py-1.5 text-[14px] font-semibold transition ${
                      chatPick === idx ? 'bg-butter text-deep-olive' : 'border border-butter/35 text-butter hover:bg-butter/15'
                    }`}
                  >
                    {pair.q}
                  </button>
                ))}
              </div>
              <div className="space-y-2.5 text-[15px]">
                <div className="ml-auto w-fit max-w-[82%] rounded-[14px] rounded-tr-xs bg-sage px-4 py-2 font-medium text-deep-olive">
                  {chatPairs[chatPick].q}
                </div>
                <div className="flex w-fit max-w-[88%] items-start gap-2 rounded-[14px] rounded-tl-xs bg-butter px-4 py-2.5 font-medium text-deep-olive">
                  <Send size={15} className="mt-1 shrink-0 text-olive" />
                  <span>{chatPairs[chatPick].a}</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
