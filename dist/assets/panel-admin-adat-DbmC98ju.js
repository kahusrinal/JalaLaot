import{D as e,Y as t,q as n,t as r}from"./client-zTQ6F2c0.js";import{n as i}from"./panel-admin-B_Nz4a7u.js";var a=`import React, { useState } from "react";
import {
  AlertTriangle,
  Anchor,
  ArrowLeft,
  CheckCircle2,
  Lock,
  Radio,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { Shell } from "../shared/jala/Shell";
import {
  setAdatDay,
  setZoneStatus as updateZoneStatus,
  toast,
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

const ADMIN_PIN = "1144";

export default function PanelAdminAdat({
  adatDay,
  signedIn,
  onNavigate,
}: Props) {
  useControls({ adatDay, signedIn });
  const s = useJala();

  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [adatNote, setAdatNote] = useState(
    "Hari Pantang Melaut ditetapkan oleh Majelis Panglima Laot Aceh.",
  );
  const [broadcastText, setBroadcastText] = useState("");

  const verifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === ADMIN_PIN) {
      setUnlocked(true);
      setPinError("");
      toast("Akses Otoritas Panglima Laot Aceh aktif.");
    } else {
      setPinError("PIN Otoritas salah. Gunakan PIN demo: 1144");
    }
  };

  const handleZoneStatus = async (zoneId: string, status: ZoneStatus) => {
    await updateZoneStatus(zoneId, status);
    const zName = ZONES.find((z) => z.id === zoneId)?.name ?? zoneId;
    toast(\`Status \${zName} diperbarui menjadi \${ZONE_STATUS_LABEL[status]}.\`);
  };

  const handleSaveAdat = (e: React.FormEvent) => {
    e.preventDefault();
    toast(\`Maklumat Hukom Adat Laot diperbarui: "\${adatNote.trim()}"\`);
  };

  const sendBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastText.trim()) return;
    toast(\`Siaran Darurat Lhok Terkirim: "\${broadcastText.trim()}"\`);
    setBroadcastText("");
  };

  return (
    <Shell view="admin" onNavigate={onNavigate}>
      <div className="mx-auto max-w-5xl px-4 py-7 sm:px-6">
        <button
          onClick={() => onNavigate?.("buyer")}
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke beranda cuaca laut
        </button>

        {!unlocked ? (
          <div className="mx-auto max-w-md rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-ocean-deep text-white">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="mt-4 text-xl font-extrabold text-ink">
              Otoritas Panglima Laot Aceh
            </h1>
            <p className="mt-1.5 text-sm text-muted">
              Masukkan PIN otoritas Lhok untuk menetapkan Hari Pantang Melaut,
              mengubah status peringatan dini zona laut, atau mengirim siaran
              darurat.
            </p>

            <form onSubmit={verifyPin} className="mt-5 space-y-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-ink">
                  PIN Otoritas Panglima Laot
                </label>
                <input
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Masukkan 4 digit PIN (1144)"
                  className="w-full rounded-xl border border-line px-4 py-3 text-sm font-bold tracking-widest focus:border-ocean focus:outline-none"
                />
              </div>

              {pinError && (
                <p className="rounded-lg bg-adat-soft px-3 py-2 text-xs font-semibold text-adat">
                  {pinError}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-ocean-deep py-3 text-sm font-bold text-white transition-colors hover:bg-ocean"
              >
                Masuk ke Panel Otoritas
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header Panel */}
            <div className="flex flex-col justify-between gap-4 rounded-2xl bg-ocean-deep p-6 text-white sm:flex-row sm:items-center">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-teal-soft">
                  <ShieldCheck className="h-3.5 w-3.5" /> Terverifikasi —
                  Majelis Panglima Laot Aceh
                </span>
                <h1 className="mt-2 text-2xl font-extrabold">
                  Panel Kendali Keselamatan & Hukom Adat Laot
                </h1>
                <p className="mt-1 text-sm text-white/80">
                  Perubahan status di panel ini langsung tersinkronisasi ke
                  dasbor seluruh nelayan.
                </p>
              </div>
              <button
                onClick={() => setUnlocked(false)}
                className="self-start rounded-xl border border-white/25 px-4 py-2 text-xs font-bold text-white hover:bg-white/10 sm:self-auto"
              >
                Kunci Panel
              </button>
            </div>

            {/* 1. Sakelar Hari Pantang Melaut */}
            <div className="rounded-2xl border border-line bg-white p-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-base font-extrabold text-ink">
                    1. Penetapan Hari Pantang Melaut (Hukom Adat)
                  </h2>
                  <p className="mt-0.5 text-xs text-muted">
                    Aktifkan saat Hari Raya, Kenduri Laot, Jumat pagi, atau
                    larangan adat darurat.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={async () => {
                    const next = !s.adatDay;
                    await setAdatDay(next);
                    toast(
                      next
                        ? "HARI PANTANG MELAUT DIAKTIFKAN — Seluruh pelayaran nelayan dikunci."
                        : "Hari Pantang Melaut dicabut — Nelayan diizinkan melaut kembali.",
                    );
                  }}
                  className={\`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white transition-colors \${
                    s.adatDay
                      ? "bg-adat hover:bg-adat/90"
                      : "bg-go hover:bg-go/90"
                  }\`}
                >
                  <Anchor className="h-4 w-4" />
                  {s.adatDay
                    ? "Status: PANTANG MELAUT AKTIF"
                    : "Status: Melaut Diizinkan (Klik untuk Kunci)"}
                </button>
              </div>

              <form onSubmit={handleSaveAdat} className="mt-4 flex gap-3">
                <input
                  value={adatNote}
                  onChange={(e) => setAdatNote(e.target.value)}
                  placeholder="Keterangan maklumat adat (mis. Kenduri Laot Lhok Lampulo)"
                  className="flex-1 rounded-xl border border-line px-3.5 py-2.5 text-sm focus:border-ocean focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-ocean px-4 py-2.5 text-xs font-bold text-white hover:bg-ocean-deep"
                >
                  Simpan Maklumat
                </button>
              </form>
            </div>

            {/* 2. Kontrol Status Peringatan 6 Zona Perairan */}
            <div className="rounded-2xl border border-line bg-white p-6">
              <h2 className="text-base font-extrabold text-ink">
                2. Override Status Peringatan Dini Per Wilayah Lhok
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Sesuaikan status keselamatan pelayaran berdasarkan pantauan
                lapangan Panglima Laot setempat.
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {ZONES.map((z) => {
                  const current = s.zoneStatus[z.id] ?? z.status;
                  return (
                    <div
                      key={z.id}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-line bg-mist/40 p-4"
                    >
                      <div>
                        <p className="font-bold text-ink">{z.name}</p>
                        <p className="text-xs text-muted">
                          {z.lhok} · Gelombang satelit: {z.wave}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => handleZoneStatus(z.id, "aman")}
                          className={\`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-all \${
                            current === "aman"
                              ? "bg-go text-white shadow-sm"
                              : "border border-line bg-white text-muted hover:text-ink"
                          }\`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" /> Aman
                        </button>
                        <button
                          type="button"
                          onClick={() => handleZoneStatus(z.id, "waspada")}
                          className={\`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-all \${
                            current === "waspada"
                              ? "bg-[#B7791F] text-white shadow-sm"
                              : "border border-line bg-white text-muted hover:text-ink"
                          }\`}
                        >
                          <AlertTriangle className="h-3.5 w-3.5" /> Waspada
                        </button>
                        <button
                          type="button"
                          onClick={() => handleZoneStatus(z.id, "bahaya")}
                          className={\`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold transition-all \${
                            current === "bahaya"
                              ? "bg-adat text-white shadow-sm"
                              : "border border-line bg-white text-muted hover:text-ink"
                          }\`}
                        >
                          <ShieldAlert className="h-3.5 w-3.5" /> Bahaya
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Siaran Peringatan Darurat */}
            <div className="rounded-2xl border border-line bg-white p-6">
              <div className="flex items-center gap-2">
                <Radio className="h-4 w-4 text-coral" />
                <h2 className="text-base font-extrabold text-ink">
                  3. Siaran Peringatan Darurat Radio & Aplikasi Nelayan
                </h2>
              </div>
              <form
                onSubmit={sendBroadcast}
                className="mt-3 flex flex-col gap-3 sm:flex-row"
              >
                <input
                  value={broadcastText}
                  onChange={(e) => setBroadcastText(e.target.value)}
                  placeholder="Contoh: Seluruh boat < 5 GT di Lhoknga harap segera merapat ke dermaga sebelum pukul 17.00 WIB..."
                  className="flex-1 rounded-xl border border-line px-4 py-2.5 text-sm focus:border-coral focus:outline-none"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-coral px-5 py-2.5 text-xs font-bold text-white hover:bg-coral-dark"
                >
                  Kirim Siaran Darurat
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </Shell>
  );
}
`,o=t(n(),1),s=t(r(),1),c=e(),l=Object.assign({"./index.tsx":i}),u=Object.assign({"./index.tsx":a}),d=typeof window<`u`&&window.parent!==window;if(d){let e=Object.entries(u).map(([e,t])=>({path:e.slice(2),code:t}));JSON.stringify(e)!==void 0&&window.parent.postMessage({type:`mp:frames-bundle`,files:e},`*`)}function f(){m();let e=l[`./index.tsx`]?.default,t=p(h(window.location.pathname,`/frames/`));return e?(0,c.jsx)(e,{...t}):(0,c.jsx)(g,{})}function p(e){let[t,n]=(0,o.useState)({});return(0,o.useEffect)(()=>{let t=t=>{let r=t.data;r&&r.type===`mp:frame-props`&&(e===null||r.frameId===e)&&n(r.props&&typeof r.props==`object`?r.props:{})};return window.addEventListener(`message`,t),d&&window.parent.postMessage({type:`mp:frame-props-request`,frameId:e},`*`),()=>window.removeEventListener(`message`,t)},[e]),t}function m(){(0,o.useEffect)(()=>{if(!d)return;let e=``,t=()=>{let t=document.elementFromPoint(2,2),n=``;for(;t;){let e=getComputedStyle(t).backgroundColor;if(e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)){n=e;break}t=t.parentElement}n||=`#ffffff`,n!==e&&(e=n,window.parent.postMessage({type:`mp:frames-background`,color:n},`*`))};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[])}function h(e,t){let n=e.lastIndexOf(t);if(n===-1)return null;let r=e.slice(n+t.length).split(`/`)[0];if(!r)return null;try{return decodeURIComponent(r)}catch{return r}}function g(){return(0,c.jsx)(`div`,{"data-mp-placeholder":!0,className:`min-h-full w-full bg-slate-50`})}var _=document.getElementById(`root`);_&&s.createRoot(_).render((0,c.jsx)(f,{}));