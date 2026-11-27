import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  BookOpen,
  Download,
  FileText,
  Code,
  LifeBuoy,
  Monitor,
  Music,
  ShieldCheck,
  Smartphone,
  Wifi,
  Projector,
  Mic2,
  CalendarDays,
  Guitar,
  Drum,
  Users,
  Presentation,
} from 'lucide-react';
import { useLocalized } from '@/hooks/useLocalized';
import { SELAH_REPO } from '@/legal/selahContent';

/*
 * Página de presentación de Selah (oortega14.com/apps/selah).
 * Tiene su propia identidad (morado y dorado, como el ícono) en vez del estilo holograma del portafolio.
 * Cuando una tienda apruebe la app, poner aquí su enlace y el botón se activa solo.
 */
const STORE = {
  appStore: 'https://apps.apple.com/app/id6831222748' as string | null,
  playStore: 'https://play.google.com/store/apps/details?id=app.selah.remote' as string | null,
  microsoftStore: 'https://apps.microsoft.com/detail/9NP5ZZWWGLFK' as string | null,
};
const RELEASES = `${SELAH_REPO}/releases/latest`;
const RELEASES_API = 'https://api.github.com/repos/oscarortega14/selah/releases/latest';

type Os = 'windows' | 'mac' | 'android' | 'ios' | 'other';

/** Qué sistema usa quien visita la página (el iPad moderno dice "Macintosh", pero tiene pantalla táctil). */
function detectOs(): Os {
  if (typeof navigator === 'undefined') return 'other';
  const ua = navigator.userAgent;
  if (/Android/i.test(ua)) return 'android';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'ios';
  if (/Macintosh|Mac OS X/i.test(ua)) return navigator.maxTouchPoints > 1 ? 'ios' : 'mac';
  if (/Windows/i.test(ua)) return 'windows';
  return 'other';
}

type Assets = { msi: string; dmg: string; apk: string };
const FALLBACK: Assets = { msi: RELEASES, dmg: RELEASES, apk: RELEASES };

/** Enlaces directos a los archivos de la última versión en GitHub; si falla, la página de la versión. */
function useLatestAssets(): Assets {
  const [assets, setAssets] = useState<Assets>(FALLBACK);
  useEffect(() => {
    let alive = true;
    fetch(RELEASES_API)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((rel: { assets?: { name: string; browser_download_url: string }[] }) => {
        const find = (ext: string) =>
          rel.assets?.find((a) => a.name.toLowerCase().endsWith(ext))?.browser_download_url ?? RELEASES;
        if (alive) setAssets({ msi: find('.msi'), dmg: find('.dmg'), apk: find('.apk') });
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  return assets;
}
const GUIDE = `${SELAH_REPO}/raw/main/docs/Guia-voluntarios-Selah.pdf`;
const IMG = '/apps/selah';

const c = {
  bg: '#110c22',
  bgSoft: '#1a1333',
  card: '#211940',
  line: 'rgba(207, 194, 255, 0.14)',
  text: '#efeaff',
  muted: '#b8addb',
  lilac: '#cfc2ff',
  purple: '#5a3bc8',
  gold: '#e9c46a',
};

const content = {
  es: {
    tagline: 'Letras y Biblia en el videobeam de tu iglesia, controladas desde el celular.',
    sub: 'Pensado para los voluntarios: se aprende en minutos. Gratis, de código abierto, sin publicidad y sin cuentas.',
    ctaWindows: 'Descargar para Windows',
    ctaMac: 'Descargar para Mac',
    ctaIos: 'Descargar en la App Store',
    ctaAndroid: 'Descargar en Google Play',
    ctaHow: 'Cómo funciona',
    pills: ['Gratis', 'Código abierto', 'Sin publicidad', 'Sin cuentas'],
    howTitle: 'Cómo funciona',
    how: [
      { icon: Projector, t: 'El computador al proyector', d: 'Instala Selah en el computador de la iglesia y conéctalo al videobeam o al TV con un cable HDMI.' },
      { icon: Wifi, t: 'El celular al mismo Wi-Fi', d: 'Abre Selah Remoto o el navegador del celular. Encuentra el computador sola; entras con la clave de 4 números o el operador te aprueba desde el computador.' },
      { icon: Smartphone, t: 'Pasa la letra desde donde estés', d: 'Siguiente estrofa, coro, Biblia o pantalla en negro, desde el computador o desde cualquier celular o iPad.' },
    ],
    featTitle: 'Todo lo que necesita el culto',
    feats: [
      { icon: Music, t: 'Canciones', d: 'Tu cancionero con búsqueda por título o por cualquier frase, con fondo propio por canción. Salta al coro o al puente con un toque. Importa OpenLyrics, Holyrics y EasyWorship.' },
      { icon: BookOpen, t: 'Biblia', d: 'Reina-Valera 1909 y Versión Biblia Libre incluidas, y más traducciones libres para descargar. Escribe «Juan 3:16», busca por frase o muestra dos traducciones a la vez.' },
      { icon: CalendarDays, t: 'Los cultos de la semana', d: 'Arma la plantilla de cada culto una vez y elige las canciones de la semana con un select por parte. Selah propone las que llevan más tiempo sin cantarse y no repite entre cultos.' },
      { icon: Guitar, t: 'Para los músicos', d: 'Cada músico ve en su celular o iPad la partitura de su instrumento, los acordes en el tono que quiera o la letra, y navega libre por las canciones de la semana sin depender de lo que esté en pantalla.' },
      { icon: Drum, t: 'Click y secuencias', d: 'Click sincronizado en los audífonos de la banda, secuencias con su pista de click y letra que pasa sola al ritmo, incluso aprendida de una grabación del culto.' },
      { icon: Users, t: 'Equipo con papeles', d: 'Cada celular entra con su papel (operador, director de alabanza, músico, predicador o medios) y solo hace lo que le toca. El computador decide quién entra.' },
      { icon: Presentation, t: 'Anuncios y presentaciones', d: 'Fotos y videos (también desde el celular), PowerPoint y PDF, carrusel de anuncios, cuenta regresiva, alertas, el logo de la iglesia y fondos animados.' },
      { icon: Mic2, t: 'Escenario y transmisión', d: 'Vista para músicos y predicador con su temporizador, letras con fondo transparente para OBS, salida NDI y la letra en el celular de la congregación con un código QR.' },
      { icon: ShieldCheck, t: 'Seguro y privado', d: 'Nadie más en el Wi-Fi puede mover la letra sin permiso. No se recopila ningún dato: todo queda en tu computador, y se lleva a otro computador con un solo archivo.' },
    ],
    shotsTitle: 'El control remoto',
    shotsSub: 'Selah Remoto para iPhone, iPad y Android (en iPad y tablets, con dos paneles). También funciona desde el navegador del celular, sin instalar nada.',
    shots: ['Canción en pantalla', 'Los cultos de la semana', 'El orden del domingo', 'Ver una canción sin proyectarla', 'Biblia', 'Versículo en pantalla', 'Buscar canciones', 'Más opciones'],
    pcAlt: 'Pantalla del operador de Selah en el computador',
    dlTitle: 'Descargas',
    dlSoon: 'Próximamente',
    dl: {
      windows: { t: 'Windows', d: 'Instalador .msi (Windows 10 y 11). Se actualiza solo.', b: 'Descargar' },
      mac: { t: 'Mac', d: 'Instalador .dmg para Mac con Apple Silicon (M1 o más nuevo). La primera vez, macOS pide permiso: Ajustes del Sistema → Privacidad y seguridad → Abrir igualmente.', b: 'Descargar' },
      ms: { t: 'Microsoft Store', d: 'La misma versión, instalada y actualizada por la tienda.' },
      ios: { t: 'iPhone y iPad', d: 'Selah Remote en la App Store. iOS y iPadOS 17 o más nuevo.' },
      play: { t: 'Google Play', d: 'Selah Remoto para celulares y tablets Android.' },
      apk: { t: 'Android (APK)', d: 'Descarga directa desde GitHub, para cualquier Android 7 o más nuevo.', b: 'Descargar' },
    },
    helpTitle: 'Ayuda',
    help: [
      { icon: FileText, t: 'Guía para voluntarios (PDF)', href: GUIDE, ext: true },
      { icon: LifeBuoy, t: 'Soporte y preguntas', href: '/apps/selah/support', ext: false },
      { icon: ShieldCheck, t: 'Política de privacidad', href: '/apps/selah/privacy', ext: false },
      { icon: Code, t: 'Código fuente', href: SELAH_REPO, ext: true },
    ],
    meaning: '«Selah» aparece en los Salmos como una pausa para detenerse y meditar.',
    footer: 'Hecho por Oscar Ortega · Licencia MIT',
  },
  en: {
    tagline: "Lyrics and Bible on your church's projector, controlled from your phone.",
    sub: 'Made for volunteers: you learn it in minutes. Free, open source, no ads and no accounts.',
    ctaWindows: 'Download for Windows',
    ctaMac: 'Download for Mac',
    ctaIos: 'Download on the App Store',
    ctaAndroid: 'Get it on Google Play',
    ctaHow: 'How it works',
    pills: ['Free', 'Open source', 'No ads', 'No accounts'],
    howTitle: 'How it works',
    how: [
      { icon: Projector, t: 'Computer to projector', d: "Install Selah on the church computer and connect it to the projector or TV with an HDMI cable." },
      { icon: Wifi, t: 'Phone on the same Wi-Fi', d: "Open Selah Remote or the phone's browser. It finds the computer by itself; you get in with the 4-digit PIN or the operator approves you from the computer." },
      { icon: Smartphone, t: 'Advance lyrics from anywhere', d: 'Next verse, chorus, Bible or black screen, from the computer or from any phone or iPad.' },
    ],
    featTitle: 'Everything the service needs',
    feats: [
      { icon: Music, t: 'Songs', d: 'Your songbook, searchable by title or any line, with its own background per song. Jump to the chorus or bridge with one tap. Imports OpenLyrics, Holyrics and EasyWorship.' },
      { icon: BookOpen, t: 'Bible', d: 'Spanish Reina-Valera 1909 and Versión Biblia Libre included, plus more free translations to download. Type "John 3:16", search by phrase or show two translations at once.' },
      { icon: CalendarDays, t: "This week's services", d: "Set up each service's template once and pick the week's songs with one dropdown per slot. Selah suggests the ones not sung in the longest time and doesn't repeat songs across services." },
      { icon: Guitar, t: 'For musicians', d: 'Each musician sees the sheet music for their instrument, chords in any key or the lyrics on their phone or iPad, and browses the week\'s songs freely, whatever is on screen.' },
      { icon: Drum, t: 'Click and backing tracks', d: "Synced click in the band's in-ears, backing tracks with their click track, and lyrics that advance on the beat, even learned from a service recording." },
      { icon: Users, t: 'Team roles', d: 'Each phone joins with its role (operator, worship leader, musician, preacher or media) and can only do its part. The computer decides who gets in.' },
      { icon: Presentation, t: 'Announcements and slides', d: 'Photos and videos (also from your phone), PowerPoint and PDF, announcement carousel, countdown, alerts, the church logo and animated backgrounds.' },
      { icon: Mic2, t: 'Stage and streaming', d: "Stage display for musicians and preacher with its timer, lyrics with a transparent background for OBS, NDI output, and lyrics on the congregation's phones through a QR code." },
      { icon: ShieldCheck, t: 'Safe and private', d: 'Nobody else on the Wi-Fi can change the slides without permission. No data is collected: everything stays on your computer, and moves to another computer in a single file.' },
    ],
    shotsTitle: 'The remote control',
    shotsSub: "Selah Remote for iPhone, iPad and Android (two panels on iPad and tablets). It also works from the phone's browser, with nothing to install.",
    shots: ['Song on screen', "This week's services", "Sunday's order", 'Look at a song without projecting it', 'Bible', 'Verse on screen', 'Song search', 'More options'],
    pcAlt: 'Selah operator screen on the computer',
    dlTitle: 'Downloads',
    dlSoon: 'Coming soon',
    dl: {
      windows: { t: 'Windows', d: '.msi installer (Windows 10 and 11). Updates itself.', b: 'Download' },
      mac: { t: 'Mac', d: '.dmg installer for Macs with Apple Silicon (M1 or newer). The first time, macOS asks for permission: System Settings → Privacy & Security → Open Anyway.', b: 'Download' },
      ms: { t: 'Microsoft Store', d: 'The same version, installed and updated by the store.' },
      ios: { t: 'iPhone and iPad', d: 'Selah Remote on the App Store. iOS and iPadOS 17 or newer.' },
      play: { t: 'Google Play', d: 'Selah Remote for Android phones and tablets.' },
      apk: { t: 'Android (APK)', d: 'Direct download from GitHub, for Android 7 or newer.', b: 'Download' },
    },
    helpTitle: 'Help',
    help: [
      { icon: FileText, t: 'Volunteer guide (PDF, Spanish)', href: GUIDE, ext: true },
      { icon: LifeBuoy, t: 'Support and FAQ', href: '/apps/selah/support', ext: false },
      { icon: ShieldCheck, t: 'Privacy policy', href: '/apps/selah/privacy', ext: false },
      { icon: Code, t: 'Source code', href: SELAH_REPO, ext: true },
    ],
    meaning: '"Selah" appears in the Psalms as a pause to stop and reflect.',
    footer: 'Made by Oscar Ortega · MIT License',
  },
};

const SHOTS = [
  '01-cancion-en-pantalla',
  '02-lista-del-culto',
  '07-culto-del-domingo',
  '08-cancion-sin-proyectar',
  '03-biblia-juan-3',
  '04-versiculo-en-pantalla',
  '05-canciones',
  '06-mas-opciones',
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-center mb-12" style={{ color: c.text }}>
      {children}
    </h2>
  );
}

function DownloadCard({
  icon: Icon,
  title,
  desc,
  href,
  label,
  soon,
}: {
  icon: typeof Monitor;
  title: string;
  desc: string;
  href: string | null;
  label: string;
  soon: string;
}) {
  return (
    <div className="rounded-2xl p-6 flex flex-col gap-3" style={{ background: c.card, border: `1px solid ${c.line}` }}>
      <div className="flex items-center gap-3">
        <Icon size={22} color={c.gold} />
        <h3 className="text-lg font-semibold" style={{ color: c.text }}>{title}</h3>
      </div>
      <p className="text-sm leading-relaxed flex-1" style={{ color: c.muted }}>{desc}</p>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
          style={{ background: c.lilac, color: '#1b1238' }}
        >
          <Download size={16} /> {label}
        </a>
      ) : (
        <span
          className="inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm"
          style={{ border: `1px dashed ${c.line}`, color: c.muted }}
        >
          {soon}
        </span>
      )}
    </div>
  );
}

export default function SelahLanding() {
  const { locale } = useLocalized();
  const { i18n } = useTranslation();
  const t = content[locale];
  const assets = useLatestAssets();
  const [os] = useState<Os>(detectOs);

  const hero = {
    windows: { href: assets.msi, label: t.ctaWindows },
    mac: { href: assets.dmg, label: t.ctaMac },
    ios: { href: STORE.appStore ?? RELEASES, label: t.ctaIos },
    android: { href: STORE.playStore ?? assets.apk, label: t.ctaAndroid },
    other: { href: assets.msi, label: t.ctaWindows },
  }[os];

  return (
    <div style={{ background: c.bg, color: c.text, minHeight: '100vh' }}>
      {/* Barra superior */}
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <img src={`${IMG}/icono.svg`} alt="" width={36} height={36} className="rounded-lg" />
          <span className="text-xl font-bold tracking-tight">Selah</span>
        </a>
        <div className="flex items-center gap-1 text-xs font-semibold uppercase">
          {(['es', 'en'] as const).map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => void i18n.changeLanguage(loc)}
              className="px-2.5 py-1.5 rounded-md"
              style={{
                color: locale === loc ? c.text : c.muted,
                background: locale === loc ? c.card : 'transparent',
              }}
            >
              {loc}
            </button>
          ))}
        </div>
      </nav>

      {/* Portada */}
      <header id="top" className="relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(60% 50% at 50% 0%, rgba(90,59,200,0.45), transparent 70%)`,
          }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-20 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src={`${IMG}/icono.svg`}
              alt="Selah"
              width={88}
              height={88}
              className="rounded-[22px] mb-6 shadow-2xl"
            />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05] mb-5">
              {t.tagline}
            </h1>
            <p className="text-lg leading-relaxed mb-8" style={{ color: c.muted }}>{t.sub}</p>
            <div className="flex flex-wrap gap-3 mb-8">
              <a
                href={hero.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition-transform hover:-translate-y-0.5"
                style={{ background: c.gold, color: '#241a05' }}
              >
                <Download size={18} /> {hero.label}
              </a>
              <a
                href="#como-funciona"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold"
                style={{ border: `1px solid ${c.line}`, color: c.text }}
              >
                {t.ctaHow}
              </a>
            </div>
            <ul className="flex flex-wrap gap-2">
              {t.pills.map((p) => (
                <li
                  key={p}
                  className="text-xs font-semibold rounded-full px-3 py-1"
                  style={{ background: c.bgSoft, color: c.lilac, border: `1px solid ${c.line}` }}
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative pb-10 sm:pb-0">
            <img
              src={`${IMG}/operador.jpg`}
              alt={t.pcAlt}
              width={1229}
              height={620}
              className="w-full rounded-xl shadow-2xl"
              style={{ border: `1px solid ${c.line}` }}
            />
            <img
              src={`${IMG}/01-cancion-en-pantalla.jpg`}
              alt={t.shots[0]}
              width={600}
              height={1304}
              className="absolute -bottom-8 left-2 sm:-left-6 w-[30%] max-w-[170px] rounded-[18px] shadow-2xl"
              style={{ border: `4px solid #000` }}
            />
          </div>
        </div>
      </header>

      {/* Cómo funciona */}
      <section id="como-funciona" className="py-20 px-4 sm:px-6" style={{ background: c.bgSoft }}>
        <div className="max-w-6xl mx-auto">
          <SectionTitle>{t.howTitle}</SectionTitle>
          <ol className="grid md:grid-cols-3 gap-6">
            {t.how.map((s, i) => (
              <li key={s.t} className="rounded-2xl p-6" style={{ background: c.card, border: `1px solid ${c.line}` }}>
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className="w-9 h-9 rounded-full grid place-items-center font-bold"
                    style={{ background: c.gold, color: '#241a05' }}
                  >
                    {i + 1}
                  </span>
                  <s.icon size={22} color={c.lilac} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{s.t}</h3>
                <p className="text-sm leading-relaxed" style={{ color: c.muted }}>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Funciones */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionTitle>{t.featTitle}</SectionTitle>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.feats.map((f) => (
              <div key={f.t} className="rounded-2xl p-6" style={{ background: c.card, border: `1px solid ${c.line}` }}>
                <f.icon size={26} color={c.gold} className="mb-4" />
                <h3 className="text-lg font-semibold mb-2">{f.t}</h3>
                <p className="text-sm leading-relaxed" style={{ color: c.muted }}>{f.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capturas del celular */}
      <section className="py-20" style={{ background: c.bgSoft }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <SectionTitle>{t.shotsTitle}</SectionTitle>
          <p className="text-center -mt-8 mb-10 max-w-2xl mx-auto" style={{ color: c.muted }}>{t.shotsSub}</p>
        </div>
        <div className="flex gap-5 overflow-x-auto px-4 sm:px-6 pb-4 snap-x snap-mandatory max-w-6xl mx-auto">
          {SHOTS.map((s, i) => (
            <figure key={s} className="shrink-0 w-[60%] sm:w-[220px] snap-center">
              <img
                src={`${IMG}/${s}.jpg`}
                alt={t.shots[i]}
                width={600}
                height={1304}
                loading="lazy"
                className="w-full rounded-[22px]"
                style={{ border: `1px solid ${c.line}` }}
              />
              <figcaption className="text-center text-sm mt-3" style={{ color: c.muted }}>{t.shots[i]}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Descargas */}
      <section id="descargas" className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionTitle>{t.dlTitle}</SectionTitle>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <DownloadCard icon={Monitor} title={t.dl.windows.t} desc={t.dl.windows.d} href={assets.msi} label={t.dl.windows.b} soon={t.dlSoon} />
            <DownloadCard icon={Monitor} title={t.dl.mac.t} desc={t.dl.mac.d} href={assets.dmg} label={t.dl.mac.b} soon={t.dlSoon} />
            <DownloadCard icon={Monitor} title={t.dl.ms.t} desc={t.dl.ms.d} href={STORE.microsoftStore} label={t.dl.ms.t} soon={t.dlSoon} />
            <DownloadCard icon={Smartphone} title={t.dl.ios.t} desc={t.dl.ios.d} href={STORE.appStore} label="App Store" soon={t.dlSoon} />
            <DownloadCard icon={Smartphone} title={t.dl.play.t} desc={t.dl.play.d} href={STORE.playStore} label="Google Play" soon={t.dlSoon} />
            <DownloadCard icon={Smartphone} title={t.dl.apk.t} desc={t.dl.apk.d} href={assets.apk} label={t.dl.apk.b} soon={t.dlSoon} />
          </div>
        </div>
      </section>

      {/* Ayuda */}
      <section className="py-20 px-4 sm:px-6" style={{ background: c.bgSoft }}>
        <div className="max-w-6xl mx-auto">
          <SectionTitle>{t.helpTitle}</SectionTitle>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.help.map((h) => {
              const inner = (
                <>
                  <h.icon size={20} color={c.lilac} />
                  <span className="font-medium">{h.t}</span>
                </>
              );
              const cls = 'flex items-center gap-3 rounded-xl px-5 py-4 transition-colors hover:brightness-125';
              const style = { background: c.card, border: `1px solid ${c.line}` };
              return h.ext ? (
                <a key={h.t} href={h.href} target="_blank" rel="noopener noreferrer" className={cls} style={style}>
                  {inner}
                </a>
              ) : (
                <Link key={h.t} to={h.href} className={cls} style={style}>
                  {inner}
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="py-12 px-4 sm:px-6 text-center text-sm" style={{ color: c.muted }}>
        <p className="italic mb-3">{t.meaning}</p>
        <p>
          © {new Date().getFullYear()} · {t.footer} ·{' '}
          <Link to="/" style={{ color: c.lilac }}>oortega14.com</Link>
        </p>
      </footer>
    </div>
  );
}
