import {
  CloudOff,
  ExternalLink,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Server,
  Twitter,
} from 'lucide-react';
import { AUTHOR_PROFILE } from '../config/author';
import type { ThemeTokens } from '../types';

interface TentangViewProps {
  c: ThemeTokens;
  darkMode: boolean;
}

export default function TentangView({ c, darkMode }: TentangViewProps) {
  return (
    <div className="space-y-8 max-w-4xl">
      <div className={`border-b pb-6 ${c.border}`}>
        <div className={`font-mono text-[11px] uppercase tracking-widest mb-2 ${c.muted}`}>
          Tentang Proyek
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight">Kenapa SKDPrep Dibuat</h1>
      </div>

      {/* Manifesto Anti-Paywall */}
      <div className={`border rounded-sm p-6 space-y-4 ${c.surface}`}>
        <p className="text-sm sm:text-base leading-relaxed">
          Website ini dibuat karena rasa kesal melihat banyak platform belajar CPNS yang mengunci
          latihan soal dasar, pembahasan, dan simulasi CAT di balik{' '}
          <strong>langganan berbayar yang mahal</strong>.
        </p>
        <p className={`text-sm leading-relaxed ${c.muted}`}>
          Persiapan tes SKD seharusnya tidak dibatasi paywall. Prinsip SKDPrep sederhana:{' '}
          <strong className={darkMode ? 'text-[#EDEDE8]' : 'text-[#1A1A18]'}>
            semua fitur inti harus gratis, cepat, tanpa paywall
          </strong>
          —bisa langsung dipakai latihan tanpa dipaksa bayar, lengkap dengan analisis kelemahan yang
          jujur setelah ujian selesai.
        </p>
      </div>

      {/* Author Profile & Socials */}
      <div className={`border rounded-sm p-6 space-y-5 ${c.surface}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b pb-4 border-[#E4E3DE] dark:border-[#2A2A27]">
          <div className="flex items-center gap-3.5">
            <div
              className={`w-11 h-11 rounded-sm font-mono font-bold text-lg flex items-center justify-center shrink-0 ${
                darkMode ? 'bg-[#34D399] text-[#0B1F17]' : 'bg-[#14533C] text-white'
              }`}
            >
              {AUTHOR_PROFILE.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <h2 className="font-bold text-base">{AUTHOR_PROFILE.name}</h2>
                <span className={`font-mono text-xs ${c.muted}`}>{AUTHOR_PROFILE.handle}</span>
              </div>
              <div className={`flex items-center gap-1.5 text-xs mt-0.5 ${c.muted}`}>
                <MapPin className="w-3.5 h-3.5" /> {AUTHOR_PROFILE.location} · {AUTHOR_PROFILE.role}
              </div>
            </div>
          </div>
        </div>

        <p className={`text-sm leading-relaxed ${c.muted}`}>{AUTHOR_PROFILE.bio}</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {AUTHOR_PROFILE.socials.map((soc) => {
            const IconComp =
              soc.icon === 'github'
                ? Github
                : soc.icon === 'instagram'
                  ? Instagram
                  : soc.icon === 'linkedin'
                    ? Linkedin
                    : soc.icon === 'twitter'
                      ? Twitter
                      : Mail;
            return (
              <a
                key={soc.label}
                href={soc.url}
                target={soc.icon === 'mail' ? undefined : '_blank'}
                rel={soc.icon === 'mail' ? undefined : 'noopener noreferrer'}
                className={`border rounded-sm p-3 flex items-center justify-between gap-2 text-xs transition-colors hover:border-[#14533C] dark:hover:border-[#34D399] ${c.surfaceSub}`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <IconComp className="w-4 h-4 shrink-0 opacity-80" />
                  <div className="min-w-0">
                    <div className="font-semibold">{soc.label}</div>
                    <div className={`truncate ${c.muted}`}>{soc.handle}</div>
                  </div>
                </div>
                <ExternalLink className={`w-3.5 h-3.5 shrink-0 ${c.muted}`} />
              </a>
            );
          })}
        </div>
      </div>

      {/* Arsitektur & Hosting Stack */}
      <div className={`border rounded-sm p-6 space-y-4 ${c.surface}`}>
        <div className="flex items-center gap-2 font-bold text-sm sm:text-base">
          <Server className="w-4 h-4 text-[#14533C] dark:text-[#34D399]" />
          Arsitektur & Hosting (Free-Tier Stack)
        </div>

        <div className="grid md:grid-cols-3 gap-3 text-xs">
          <div className={`border rounded-sm p-4 space-y-1.5 ${c.surfaceSub}`}>
            <div className="font-bold">Hosting Statis Gratis</div>
            <div className={`font-mono text-[10px] uppercase tracking-wider ${c.muted}`}>
              GitHub Pages / Cloudflare Pages
            </div>
            <p className={`leading-relaxed ${c.muted}`}>
              Situs statis yang bisa di-deploy gratis dari GitHub, dengan SSL otomatis dan tanpa
              biaya server.
            </p>
          </div>

          <div className={`border rounded-sm p-4 space-y-1.5 ${c.surfaceSub}`}>
            <div className="font-bold">Penyimpanan Lokal</div>
            <div className={`font-mono text-[10px] uppercase tracking-wider ${c.muted}`}>
              localStorage Browser
            </div>
            <p className={`leading-relaxed ${c.muted}`}>
              Riwayat ujian, bookmark, dan profil tersimpan di browser ini saja — tanpa akun server
              dan tanpa sinkronisasi lintas perangkat.
            </p>
          </div>

          <div className={`border rounded-sm p-4 space-y-1.5 ${c.surfaceSub}`}>
            <div className="flex items-center gap-1.5 font-bold">
              <CloudOff className="w-3.5 h-3.5 opacity-70" /> Cloudflare R2
            </div>
            <div className={`font-mono text-[10px] uppercase tracking-wider ${c.muted}`}>
              Belum Diperlukan
            </div>
            <p className={`leading-relaxed ${c.muted}`}>
              Soal berbasis teks dan visual Matriks SVG hanya berukuran beberapa kilobyte, sehingga
              tidak butuh object storage terpisah.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
