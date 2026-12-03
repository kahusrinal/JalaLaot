import{K as e,T as t,W as n,t as r}from"./client-BWu328fj.js";import{n as i}from"./4P8onrt99bWKBDQEGKzorS.frame-CMQUpRll.js";var a=`import React from "react";
import {
  AlertTriangle,
  Anchor,
  BellRing,
  CheckCircle2,
  Clock,
  CloudSun,
  Compass,
  Map,
  PhoneCall,
  ShieldAlert,
  Thermometer,
  Waves,
  Wind,
} from "lucide-react";
import { Shell } from "../shared/jala/Shell";
import { AdatBanner } from "../shared/jala/AdatBanner";
import {
  enableMarineAlerts,
  set,
  useControls,
  useJala,
} from "../shared/jala/store";
import type { View } from "../shared/jala/store";
import { ZONES, ZONE_STATUS_LABEL } from "../shared/jala/aceh";
import type { ZoneStatus } from "../shared/jala/aceh";

type Props = {
  adatDay?: boolean;
  signedIn?: boolean;
  onNavigate?: (view: View) => void;
};

const STATUS_STYLE: Record<
  ZoneStatus | "pantang",
  { badge: string; border: string; bg: string; icon: React.ReactNode }
> = {
  aman: {
    badge: "bg-go-soft text-go",
    border: "border-go/30",
    bg: "bg-white",
    icon: <CheckCircle2 className="h-4 w-4 text-go" />,
  },
  waspada: {
    badge: "bg-[#FDF3E1] text-[#8A5A12]",
    border: "border-[#B7791F]/40",
    bg: "bg-[#FFFDF8]",
    icon: <AlertTriangle className="h-4 w-4 text-[#B7791F]" />,
  },
  bahaya: {
    badge: "bg-adat-soft text-adat",
    border: "border-adat/40",
    bg: "bg-[#FFF8F8]",
    icon: <ShieldAlert className="h-4 w-4 text-adat" />,
  },
  pantang: {
    badge: "bg-adat-soft text-adat",
    border: "border-adat/40",
    bg: "bg-[#FFF8F8]",
    icon: <Anchor className="h-4 w-4 text-adat" />,
  },
};

export default function App({ adatDay, signedIn, onNavigate }: Props) {
  useControls({ adatDay, signedIn });
  const s = useJala();

  const getEffectiveStatus = (id: string): ZoneStatus | "pantang" => {
    if (s.adatDay) return "pantang";
    return s.zoneStatus[id] ?? ZONES.find((z) => z.id === id)?.status ?? "aman";
  };

  const activeZone = ZONES.find((z) => z.id === s.selectedZoneId) ?? ZONES[0];
  const activeStatus = getEffectiveStatus(activeZone.id);
  const alertZones = ZONES.filter((z) => {
    const st = getEffectiveStatus(z.id);
    return st === "bahaya" || st === "waspada";
  });

  return (
    <Shell view="buyer" onNavigate={onNavigate}>
      {/* Hero: Sistem Informasi Cuaca & Keselamatan Pelayaran Nelayan */}
      <section className="bg-ocean-deep text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-soft">
                <Compass className="h-3.5 w-3.5" /> Sistem Peringatan Dini &
                Navigasi Cuaca Maritim Aceh
              </span>
              <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
                Cek Gelombang & Angin Laut Sebelum Lepas Jangkar.
              </h1>
              <p className="mt-2.5 text-sm leading-relaxed text-white/80 sm:text-base">
                Pantau tinggi gelombang permukaan laut, kecepatan angin (knot),
                prakiraan cuaca per jam, serta ketetapan Hari Pantang Melaut
                dari Panglima Laot di seluruh perairan Aceh.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => enableMarineAlerts()}
                className="inline-flex items-center gap-2 rounded-xl bg-coral px-4 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-coral-dark"
              >
                <BellRing className="h-4 w-4" />
                {s.alertsEnabled
                  ? "Notifikasi Cuaca Aktif"
                  : "Aktifkan Peringatan Dini HP"}
              </button>
              <button
                onClick={() => set({ mapOpen: true })}
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20"
              >
                Buka Peta Zona Laut
              </button>
            </div>
          </div>

          {/* Peringatan Dini Cuaca Buruk Real-Time */}
          {!s.adatDay && alertZones.length > 0 && (
            <div className="mt-6 flex flex-col gap-3 rounded-xl border border-coral/40 bg-coral/15 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-coral" />
                <div className="text-sm">
                  <p className="font-bold text-white">
                    Peringatan Dini Cuaca Laut ({alertZones.length} Wilayah
                    Perairan)
                  </p>
                  <p className="mt-0.5 text-xs text-white/85">
                    Kondisi gelombang tinggi / angin kencang terdeteksi di:{" "}
                    <strong>
                      {alertZones
                        .map((z) => \`\${z.name} (\${z.wave}, \${z.wind})\`)
                        .join(" · ")}
                    </strong>
                    .
                  </p>
                </div>
              </div>
              <button
                onClick={() => set({ selectedZoneId: alertZones[0].id })}
                className="shrink-0 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-ocean-deep hover:bg-white/90"
              >
                Lihat Detail
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Konten Utama: Pemilih Lhok + Detail Cuaca Laut & Prakiraan Per 3 Jam */}
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-7 sm:px-6">
        {/* Pilihan 6 Wilayah Perairan Aceh */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-ink sm:text-lg">
              Pilih Wilayah Perairan / Lhok
            </h2>
            <span className="text-xs text-muted">
              Data satelit maritim diperbarui otomatis
            </span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ZONES.map((z) => {
              const st = getEffectiveStatus(z.id);
              const style = STATUS_STYLE[st];
              const selected = z.id === activeZone.id;
              return (
                <button
                  key={z.id}
                  onClick={() => set({ selectedZoneId: z.id })}
                  className={\`flex flex-col rounded-xl border p-4 text-left transition-all \${style.bg} \${
                    selected
                      ? "ring-2 ring-ocean " + style.border
                      : "border-line hover:border-ocean/40"
                  }\`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-bold text-ink">{z.name}</p>
                      <p className="text-xs text-muted">{z.area}</p>
                    </div>
                    <span
                      className={\`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold \${style.badge}\`}
                    >
                      {style.icon}
                      {st === "pantang"
                        ? "Pantang"
                        : st === "aman"
                          ? "Aman"
                          : st === "waspada"
                            ? "Waspada"
                            : "Bahaya"}
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line/70 pt-3 text-xs">
                    <div>
                      <span className="text-muted">Gelombang</span>
                      <p className="font-bold text-ocean">{z.wave}</p>
                    </div>
                    <div>
                      <span className="text-muted">Angin</span>
                      <p className="font-bold text-ink">{z.wind}</p>
                    </div>
                    <div>
                      <span className="text-muted">Cuaca</span>
                      <p className="truncate font-semibold text-ink">
                        {z.weather}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel Detail Zona Terpilih */}
        <section className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-line bg-mist/60 p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
                  {activeZone.name}
                </h2>
                <span
                  className={\`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold \${STATUS_STYLE[activeStatus].badge}\`}
                >
                  {STATUS_STYLE[activeStatus].icon}
                  {ZONE_STATUS_LABEL[activeStatus]}
                </span>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                <Anchor className="h-4 w-4 text-ocean" /> {activeZone.lhok} ·{" "}
                {activeZone.area}
              </p>
            </div>

            <a
              href={\`tel:\${activeZone.emergencyPhone.replace(/-/g, "")}\`}
              className="inline-flex items-center gap-2 self-start rounded-xl border border-adat/30 bg-adat-soft px-4 py-2.5 text-xs font-bold text-adat transition-colors hover:bg-adat hover:text-white sm:self-auto"
            >
              <PhoneCall className="h-4 w-4" /> Posko Darurat Lhok:{" "}
              {activeZone.emergencyPhone}
            </a>
          </div>

          <div className="p-5 sm:p-6">
            {/* 6 Parameter Utama Maritim */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              <MetricBox
                icon={<Waves className="h-4 w-4 text-ocean" />}
                label="Gelombang Permukaan"
                value={activeZone.wave}
                sub="Tinggi signifikan"
              />
              <MetricBox
                icon={<Wind className="h-4 w-4 text-teal" />}
                label="Kecepatan Angin"
                value={activeZone.wind}
                sub={\`Arah \${activeZone.windDirection}\`}
              />
              <MetricBox
                icon={<CloudSun className="h-4 w-4 text-coral" />}
                label="Kondisi Cuaca"
                value={activeZone.weather}
                sub="Perairan terbuka"
              />
              <MetricBox
                icon={<Thermometer className="h-4 w-4 text-ocean" />}
                label="Suhu Permukaan Laut"
                value={activeZone.seaTemp}
                sub="Sea Surface Temp"
              />
              <MetricBox
                icon={<Compass className="h-4 w-4 text-teal" />}
                label="Kecepatan Arus"
                value={activeZone.currentSpeed}
                sub="Arus permukaan"
              />
              <MetricBox
                icon={<Anchor className="h-4 w-4 text-ink" />}
                label="Potensi Tangkapan"
                value={activeZone.fish[0]}
                sub={activeZone.fish.slice(1).join(", ")}
              />
            </div>

            {/* Rekomendasi Keselamatan Kapal */}
            <div
              className={\`mt-5 rounded-xl border p-4 text-sm \${
                activeStatus === "bahaya" || activeStatus === "pantang"
                  ? "border-adat/30 bg-adat-soft text-ink"
                  : activeStatus === "waspada"
                    ? "border-[#B7791F]/30 bg-[#FDF3E1] text-ink"
                    : "border-go/30 bg-go-soft text-ink"
              }\`}
            >
              <p className="font-bold">
                {activeStatus === "pantang"
                  ? "Ketetapan Hukom Adat Laot (Pantang Melaut):"
                  : "Rekomendasi Kelayakan Melaut:"}
              </p>
              <p className="mt-1 leading-relaxed">
                {activeStatus === "pantang"
                  ? "Seluruh nelayan dilarang turun ke laut hari ini sesuai keputusan Panglima Laot. Pelanggaran dikenakan sanksi adat."
                  : \`\${activeZone.vesselAdvice} \${activeZone.note}\`}
              </p>
            </div>

            {/* Prakiraan Cuaca Laut Beberapa Jam ke Depan */}
            <div className="mt-6">
              <div className="mb-3 flex items-center gap-2">
                <Clock className="h-4 w-4 text-ocean" />
                <h3 className="text-sm font-bold text-ink sm:text-base">
                  Prakiraan Cuaca Laut Beberapa Jam ke Depan
                </h3>
              </div>

              {/* Prakiraan Cuaca Besok untuk Persiapan Nelayan */}
              <div className="mt-6 rounded-xl border border-line bg-mist p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-ocean">
                      Persiapan Melaut — {activeZone.tomorrow.dateLabel}
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      Prediksi gelombang & angin untuk merencanakan
                      keberangkatan besok
                    </p>
                  </div>
                  <span
                    className={\`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold \${
                      s.adatDay
                        ? "bg-adat-soft text-adat"
                        : activeZone.tomorrow.status === "aman"
                          ? "bg-go-soft text-go"
                          : activeZone.tomorrow.status === "waspada"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-adat-soft text-adat"
                    }\`}
                  >
                    {s.adatDay
                      ? "Pantang Melaut"
                      : activeZone.tomorrow.status === "aman"
                        ? "Besok Aman Melaut"
                        : activeZone.tomorrow.status === "waspada"
                          ? "Besok Waspada"
                          : "Besok Bahaya"}
                  </span>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <div className="rounded-lg border border-line bg-white px-3.5 py-2.5">
                    <p className="text-[11px] text-muted">
                      Estimasi Gelombang Besok
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-ink">
                      {activeZone.tomorrow.waveRange}
                    </p>
                  </div>
                  <div className="rounded-lg border border-line bg-white px-3.5 py-2.5">
                    <p className="text-[11px] text-muted">
                      Kecepatan Angin Besok
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-ink">
                      {activeZone.tomorrow.windRange}
                    </p>
                  </div>
                  <div className="rounded-lg border border-line bg-white px-3.5 py-2.5">
                    <p className="text-[11px] text-muted">Cuaca Umum Besok</p>
                    <p className="mt-0.5 text-sm font-bold text-ink">
                      {activeZone.tomorrow.weather}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-xs font-medium text-ink/85">
                  Rekomendasi Persiapan:{" "}
                  <span className="font-normal text-muted">
                    {activeZone.tomorrow.advice}
                  </span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {activeZone.hourly.map((h, i) => {
                  const hStyle = STATUS_STYLE[s.adatDay ? "pantang" : h.status];
                  return (
                    <div
                      key={i}
                      className={\`rounded-xl border p-3.5 \${hStyle.border} \${hStyle.bg}\`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-ocean">
                          {h.time}
                        </span>
                        {hStyle.icon}
                      </div>
                      <p className="mt-2 text-base font-extrabold text-ink">
                        {h.waveM} m
                      </p>
                      <p className="text-xs font-semibold text-teal">
                        {h.windKn} knot
                      </p>
                      <p className="mt-1 truncate text-[11px] text-muted">
                        {h.weather}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}

function MetricBox({
  icon,
  label,
  value,
  sub,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-xl border border-line bg-mist/40 p-3.5">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-muted">
        {icon}
        <span className="truncate">{label}</span>
      </div>
      <p className="mt-1.5 text-base font-extrabold text-ink sm:text-lg">
        {value}
      </p>
      <p className="mt-0.5 truncate text-[11px] text-muted">{sub}</p>
    </div>
  );
}
`,o=e(n(),1),s=e(r(),1),c=t(),l=Object.assign({"./index.tsx":i}),u=Object.assign({"./index.tsx":a}),d=typeof window<`u`&&window.parent!==window;if(d){let e=Object.entries(u).map(([e,t])=>({path:e.slice(2),code:t}));JSON.stringify(e)!==void 0&&window.parent.postMessage({type:`mp:frames-bundle`,files:e},`*`)}function f(){m();let e=l[`./index.tsx`]?.default,t=p(h(window.location.pathname,`/frames/`));return e?(0,c.jsx)(e,{...t}):(0,c.jsx)(g,{})}function p(e){let[t,n]=(0,o.useState)({});return(0,o.useEffect)(()=>{let t=t=>{let r=t.data;r&&r.type===`mp:frame-props`&&(e===null||r.frameId===e)&&n(r.props&&typeof r.props==`object`?r.props:{})};return window.addEventListener(`message`,t),d&&window.parent.postMessage({type:`mp:frame-props-request`,frameId:e},`*`),()=>window.removeEventListener(`message`,t)},[e]),t}function m(){(0,o.useEffect)(()=>{if(!d)return;let e=``,t=()=>{let t=document.elementFromPoint(2,2),n=``;for(;t;){let e=getComputedStyle(t).backgroundColor;if(e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)){n=e;break}t=t.parentElement}n||=`#ffffff`,n!==e&&(e=n,window.parent.postMessage({type:`mp:frames-background`,color:n},`*`))};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[])}function h(e,t){let n=e.lastIndexOf(t);if(n===-1)return null;let r=e.slice(n+t.length).split(`/`)[0];if(!r)return null;try{return decodeURIComponent(r)}catch{return r}}function g(){return(0,c.jsx)(`div`,{"data-mp-placeholder":!0,className:`min-h-full w-full bg-slate-50`})}var _=document.getElementById(`root`);_&&s.createRoot(_).render((0,c.jsx)(f,{}));