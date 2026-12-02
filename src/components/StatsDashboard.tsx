import { useMemo, useState } from 'react';
import { Activity, Crosshair, Gauge, Sparkles } from 'lucide-react';
import { RADAR_METRICS, SEASONS } from '../data/raphinha';
import type { Lang } from '../i18n/translations';
import { TRANSLATIONS } from '../i18n/translations';
import { CustomSelect } from './CustomSelect';

interface StatsDashboardProps {
  lang: Lang;
}

export function StatsDashboard({ lang }: StatsDashboardProps) {
  const t = TRANSLATIONS[lang].stats;
  const [seasonId, setSeasonId] = useState(SEASONS[0].id);

  const season = useMemo(
    () => SEASONS.find((s) => s.id === seasonId) ?? SEASONS[0],
    [seasonId],
  );

  const per90 = ((season.goals + season.assists) / Math.max(season.minutes / 90, 1)).toFixed(2);
  const maxCompTotal = Math.max(
    ...season.competitions.map((c) => c.goals + c.assists),
    1,
  );

  // Coordenadas del hexágono radar (centro 130,130, radio máx 88)
  const cx = 130;
  const cy = 130;
  const maxR = 86;
  const radarPoints = RADAR_METRICS.map((m, idx) => {
    const angle = (Math.PI * 2 * idx) / RADAR_METRICS.length - Math.PI / 2;
    const r = (m.value / 100) * maxR;
    return {
      ...m,
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      lx: cx + (maxR + 22) * Math.cos(angle),
      ly: cy + (maxR + 22) * Math.sin(angle),
      ax: cx + maxR * Math.cos(angle),
      ay: cy + maxR * Math.sin(angle),
    };
  });
  const polygonPath = radarPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <section id="stats" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 border-b border-[#1E294A]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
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

        <CustomSelect
          label={t.seasonFilter}
          value={seasonId}
          onChange={setSeasonId}
          options={SEASONS.map((s) => ({ value: s.id, label: `${s.label} — ${s.club}` }))}
          className="w-full sm:w-64"
        />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-[#0D1224] border border-[#1E294A] p-4 rounded-xs transition-all duration-300 hover:border-[#A50044]">
          <div className="flex items-center justify-between text-[#94A3B8] mb-2">
            <span className="font-mono-tech text-xs uppercase">{t.goals}</span>
            <Crosshair className="w-4 h-4 text-[#A50044]" />
          </div>
          <p className="font-display font-extrabold text-3xl text-[#F4F6FB]">{season.goals}</p>
          <p className="font-mono-tech text-[11px] text-[#94A3B8] mt-1">
            {t.xg}: <span className="text-[#EDBB00]">{season.xG}</span>
          </p>
        </div>

        <div className="bg-[#0D1224] border border-[#1E294A] p-4 rounded-xs transition-all duration-300 hover:border-[#004D98]">
          <div className="flex items-center justify-between text-[#94A3B8] mb-2">
            <span className="font-mono-tech text-xs uppercase">{t.assists}</span>
            <Sparkles className="w-4 h-4 text-[#1D7AFC]" />
          </div>
          <p className="font-display font-extrabold text-3xl text-[#F4F6FB]">{season.assists}</p>
          <p className="font-mono-tech text-[11px] text-[#94A3B8] mt-1">
            {t.xa}: <span className="text-[#1D7AFC]">{season.xA}</span>
          </p>
        </div>

        <div className="bg-[#0D1224] border border-[#1E294A] p-4 rounded-xs transition-all duration-300 hover:border-[#EDBB00]">
          <div className="flex items-center justify-between text-[#94A3B8] mb-2">
            <span className="font-mono-tech text-xs uppercase">{t.ga}</span>
            <Gauge className="w-4 h-4 text-[#EDBB00]" />
          </div>
          <p className="font-display font-extrabold text-3xl text-[#EDBB00]">
            {season.goals + season.assists}
          </p>
          <p className="font-mono-tech text-[11px] text-[#94A3B8] mt-1">
            {per90} {t.per90}
          </p>
        </div>

        <div className="bg-[#0D1224] border border-[#1E294A] p-4 rounded-xs transition-all duration-300 hover:border-[#A50044]">
          <div className="flex items-center justify-between text-[#94A3B8] mb-2">
            <span className="font-mono-tech text-xs uppercase">{t.keyPasses}</span>
            <Activity className="w-4 h-4 text-[#10B981]" />
          </div>
          <p className="font-display font-extrabold text-3xl text-[#F4F6FB]">{season.keyPasses}</p>
          <p className="font-mono-tech text-[11px] text-[#94A3B8] mt-1">
            {t.dribbles}: <span className="text-[#F4F6FB]">{season.dribbles}</span>
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-[#0D1224] border border-[#1E294A] p-5 sm:p-6 rounded-xs">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display font-bold text-lg text-[#F4F6FB]">{t.byCompetition}</h3>
            <span className="font-mono-tech text-xs text-[#94A3B8]">
              {season.matches} PJ · {season.minutes} min
            </span>
          </div>

          <div className="space-y-5">
            {season.competitions.map((comp) => {
              const goalPct = (comp.goals / maxCompTotal) * 100;
              const assistPct = (comp.assists / maxCompTotal) * 100;
              return (
                <div key={comp.name} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-[#F4F6FB]">{comp.name}</span>
                    <span className="font-mono-tech text-xs text-[#94A3B8]">
                      <strong className="text-[#A50044]">{comp.goals}G</strong> ·{' '}
                      <strong className="text-[#1D7AFC]">{comp.assists}A</strong> ({comp.matches} PJ)
                    </span>
                  </div>
                  <div className="h-3 w-full bg-[#070913] border border-[#1E294A] rounded-xs flex overflow-hidden">
                    <div
                      style={{ width: `${goalPct}%` }}
                      className="h-full bg-[#A50044] transition-all duration-500"
                      title={`${comp.goals} ${t.goals}`}
                    />
                    <div
                      style={{ width: `${assistPct}%` }}
                      className="h-full bg-[#004D98] transition-all duration-500"
                      title={`${comp.assists} ${t.assists}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-5 mt-6 pt-4 border-t border-[#1E294A] font-mono-tech text-xs text-[#94A3B8]">
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 bg-[#A50044] inline-block rounded-xs" /> {t.goals}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 bg-[#004D98] inline-block rounded-xs" /> {t.assists}
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 bg-[#0D1224] border border-[#1E294A] p-5 sm:p-6 rounded-xs flex flex-col items-center justify-between">
          <div className="w-full flex items-center justify-between mb-2">
            <h3 className="font-display font-bold text-lg text-[#F4F6FB]">{t.radarTitle}</h3>
            <span className="font-mono-tech text-xs text-[#EDBB00]">OVR 92</span>
          </div>

          <svg viewBox="0 0 260 260" className="w-full max-w-[260px] h-auto" role="img" aria-label={t.radarTitle}>
            {[0.33, 0.66, 1].map((scale) => {
              const ring = RADAR_METRICS.map((_, idx) => {
                const angle = (Math.PI * 2 * idx) / RADAR_METRICS.length - Math.PI / 2;
                const r = maxR * scale;
                return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
              }).join(' ');
              return (
                <polygon
                  key={scale}
                  points={ring}
                  fill="none"
                  stroke="#1E294A"
                  strokeWidth="1"
                />
              );
            })}

            {radarPoints.map((p) => (
              <line
                key={p.key}
                x1={cx}
                y1={cy}
                x2={p.ax}
                y2={p.ay}
                stroke="#1E294A"
                strokeWidth="1"
              />
            ))}

            <polygon
              points={polygonPath}
              fill="rgba(165, 0, 68, 0.32)"
              stroke="#EDBB00"
              strokeWidth="2"
              className="transition-all duration-500"
            />

            {radarPoints.map((p) => (
              <g key={p.key}>
                <circle cx={p.x} cy={p.y} r="3.5" fill="#EDBB00" />
                <text
                  x={p.lx}
                  y={p.ly}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#94A3B8"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {lang === 'es' ? p.labelEs : p.labelEn}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
