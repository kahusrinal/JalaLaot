import{K as e,T as t,W as n,t as r}from"./client-BWu328fj.js";import{n as i}from"./ecMrc2FGCZdxhpoGnHLyam.frame-DjLwhV-X.js";var a=`import React, { useEffect, useState } from "react";
import { ArrowLeft, Check, MapPin, ShieldCheck, Snowflake } from "lucide-react";
import { Shell } from "../shared/jala/Shell";
import { initials } from "../shared/jala/Navbar";
import { AddressFields } from "../shared/jala/AddressFields";
import {
  ENABLE_MARKETPLACE,
  openAuth,
  updateProfile,
  useControls,
  useJala,
} from "../shared/jala/store";
import type { View } from "../shared/jala/store";
import { coldChainFor, pickupAllowed } from "../shared/jala/aceh";

type Props = {
  signedIn?: boolean;
  onNavigate?: (view: View) => void;
};

export default function App({ signedIn = true, onNavigate }: Props) {
  useControls({ signedIn });
  const s = useJala();
  const u = s.user;

  const [name, setName] = useState(u?.name ?? "");
  const [phone, setPhone] = useState(u?.phone ?? "");
  const [regency, setRegency] = useState(u?.regency ?? "Banda Aceh");
  const [district, setDistrict] = useState(u?.district ?? "");
  const [detail, setDetail] = useState(u?.detail ?? "");
  const [saved, setSaved] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!u) return;
    setName(u.name);
    setPhone(u.phone);
    setRegency(u.regency);
    setDistrict(u.district);
    setDetail(u.detail);
  }, [u?.email]);

  if (!u) {
    return (
      <Shell view="profile" onNavigate={onNavigate}>
        <div className="mx-auto max-w-md px-4 py-16 text-center">
          <h1 className="text-xl font-bold text-ink">
            Masuk untuk mengelola profil
          </h1>
          <p className="mt-2 text-sm text-muted">
            Data domisili dan pelabuhan lhok tersimpan pada akun Anda.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              onClick={() => openAuth("login")}
              className="rounded-lg bg-coral px-5 py-2.5 text-sm font-semibold text-white"
            >
              Masuk
            </button>
            <button
              onClick={() => onNavigate?.("buyer")}
              className="rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-ink"
            >
              Beranda
            </button>
          </div>
        </div>
      </Shell>
    );
  }

  const chain = coldChainFor(regency);
  const dirty =
    name !== u.name ||
    phone !== u.phone ||
    regency !== u.regency ||
    district !== u.district ||
    detail !== u.detail;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    const trimmedDetail = detail.trim();

    if (
      !trimmedDetail ||
      (!/\\d/.test(trimmedDetail) && !/\\bno\\b/i.test(trimmedDetail))
    ) {
      setFormError(
        "Alamat lengkap wajib mencantumkan nomor rumah (contoh: Jl. Teuku Umar No. 14, Gampong Lampulo).",
      );
      return;
    }

    updateProfile({
      name: name.trim() || u.name,
      phone: phone.trim(),
      regency,
      district: district.trim(),
      detail: trimmedDetail,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <Shell view="profile" onNavigate={onNavigate}>
      <div className="mx-auto max-w-4xl px-4 py-7 sm:px-6">
        <button
          onClick={() => onNavigate?.("buyer")}
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors duration-150 hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" /> Kembali ke beranda cuaca laut
        </button>

        <div
          className={\`grid gap-6 \${ENABLE_MARKETPLACE ? "lg:grid-cols-[1fr_300px]" : "max-w-2xl"}\`}
        >
          <form
            onSubmit={submit}
            className="rounded-2xl border border-line bg-white p-5 sm:p-7"
          >
            <div className="flex items-center gap-4 border-b border-line pb-5">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ocean text-lg font-bold text-white">
                {initials(u.name)}
              </span>
              <div className="min-w-0">
                <h1 className="text-xl font-bold text-ink">
                  {ENABLE_MARKETPLACE
                    ? "Profil & Alamat Saya"
                    : "Profil Nelayan & Domisili"}
                </h1>
                <p className="truncate text-sm text-muted">{u.email}</p>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <h2 className="text-sm font-bold text-ink">Data diri</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink">
                    Nama lengkap
                  </span>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm focus:border-teal focus:outline-none"
                  />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-xs font-semibold text-ink">
                    Nomor HP / WhatsApp
                  </span>
                  <input
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0812 xxxx xxxx"
                    className="w-full rounded-lg border border-line px-3.5 py-2.5 text-sm focus:border-teal focus:outline-none"
                  />
                </label>
              </div>

              <div className="border-t border-line pt-5">
                <h2 className="text-sm font-bold text-ink">
                  {ENABLE_MARKETPLACE
                    ? "Alamat pengiriman utama"
                    : "Alamat & Wilayah Lhok"}
                </h2>
                <p className="mt-0.5 text-xs text-muted">
                  {ENABLE_MARKETPLACE
                    ? "Dipakai otomatis saat checkout. Anda tetap bisa mengirim ke alamat lain per pesanan."
                    : "Digunakan untuk menyesuaikan informasi cuaca perairan dan kontak darurat Panglima Laot terdekat."}
                </p>
                <div className="mt-4">
                  <AddressFields
                    regency={regency}
                    district={district}
                    detail={detail}
                    onRegency={(v) => {
                      setRegency(v);
                      setDistrict("");
                    }}
                    onDistrict={setDistrict}
                    onDetail={setDetail}
                  />
                  <p className="mt-1.5 text-[11px] text-muted">
                    * Wajib mencantumkan nomor rumah untuk kejelasan lokasi
                    tempat tinggal.
                  </p>
                </div>
              </div>
            </div>

            {formError && (
              <p className="mt-4 rounded-lg bg-adat-soft px-3.5 py-2.5 text-xs font-medium text-adat">
                {formError}
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-line pt-5">
              {saved && (
                <span className="inline-flex items-center gap-1 text-sm font-medium text-go">
                  <Check className="h-4 w-4" /> Tersimpan
                </span>
              )}
              <button
                disabled={!dirty}
                className="rounded-lg bg-coral px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-coral-dark disabled:cursor-not-allowed disabled:bg-line disabled:text-muted"
              >
                Simpan Perubahan
              </button>
            </div>
          </form>

          {/* Kartu samping hanya tampil jika fitur E-Commerce diaktifkan */}
          {ENABLE_MARKETPLACE && (
            <aside className="space-y-4">
              <div className="rounded-2xl border border-line bg-white p-5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-ink">
                  <MapPin className="h-3.5 w-3.5 text-coral" /> Pratinjau label
                  kiriman
                </p>
                <div className="mt-3 rounded-xl border border-dashed border-line bg-mist p-3.5 text-xs leading-relaxed">
                  <p className="font-bold text-ink">
                    {name || "—"} · {phone || "—"}
                  </p>
                  <p className="mt-1 text-ink/80">
                    {detail || "Alamat jalan belum diisi"}
                  </p>
                  <p className="text-muted">
                    {district ? \`Kec. \${district}, \` : ""}
                    {regency}, Aceh
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-white p-5">
                <p className="flex items-center gap-1.5 text-xs font-bold text-ink">
                  <Snowflake className="h-3.5 w-3.5 text-frost" /> Estimasi
                  rantai dingin
                </p>
                <p className="mt-3 text-xl font-bold text-ink">
                  Rp {chain.fee.toLocaleString("id-ID")}
                </p>
                <p className="text-xs text-muted">per toko, ke {regency}</p>
                <p className="mt-3 text-xs font-medium text-ink">
                  {chain.method}
                </p>
                <p className="text-xs text-muted">{chain.eta}</p>
                {pickupAllowed(regency) && (
                  <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-teal-soft px-2.5 py-2 text-xs font-medium text-teal">
                    <ShieldCheck className="h-4 w-4 shrink-0" /> Bisa ambil
                    sendiri di TPI (gratis ongkir)
                  </p>
                )}
              </div>
            </aside>
          )}
        </div>
      </div>
    </Shell>
  );
}
`,o=e(n(),1),s=e(r(),1),c=t(),l=Object.assign({"./index.tsx":i}),u=Object.assign({"./index.tsx":a}),d=typeof window<`u`&&window.parent!==window;if(d){let e=Object.entries(u).map(([e,t])=>({path:e.slice(2),code:t}));JSON.stringify(e)!==void 0&&window.parent.postMessage({type:`mp:frames-bundle`,files:e},`*`)}function f(){m();let e=l[`./index.tsx`]?.default,t=p(h(window.location.pathname,`/frames/`));return e?(0,c.jsx)(e,{...t}):(0,c.jsx)(g,{})}function p(e){let[t,n]=(0,o.useState)({});return(0,o.useEffect)(()=>{let t=t=>{let r=t.data;r&&r.type===`mp:frame-props`&&(e===null||r.frameId===e)&&n(r.props&&typeof r.props==`object`?r.props:{})};return window.addEventListener(`message`,t),d&&window.parent.postMessage({type:`mp:frame-props-request`,frameId:e},`*`),()=>window.removeEventListener(`message`,t)},[e]),t}function m(){(0,o.useEffect)(()=>{if(!d)return;let e=``,t=()=>{let t=document.elementFromPoint(2,2),n=``;for(;t;){let e=getComputedStyle(t).backgroundColor;if(e&&e!==`transparent`&&!/rgba\(.*,\s*0\)$/.test(e)){n=e;break}t=t.parentElement}n||=`#ffffff`,n!==e&&(e=n,window.parent.postMessage({type:`mp:frames-background`,color:n},`*`))};t();let n=window.setInterval(t,1e3);return()=>window.clearInterval(n)},[])}function h(e,t){let n=e.lastIndexOf(t);if(n===-1)return null;let r=e.slice(n+t.length).split(`/`)[0];if(!r)return null;try{return decodeURIComponent(r)}catch{return r}}function g(){return(0,c.jsx)(`div`,{"data-mp-placeholder":!0,className:`min-h-full w-full bg-slate-50`})}var _=document.getElementById(`root`);_&&s.createRoot(_).render((0,c.jsx)(f,{}));