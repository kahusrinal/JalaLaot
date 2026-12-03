import React from "react";
import { Lock, Radio, X } from "lucide-react";
import { Navbar } from "./Navbar";
import { AdatBanner } from "./AdatBanner";
import { CartDrawer } from "./CartDrawer";
import { AuthModal } from "./AuthModal";
import { ZoneMapModal } from "./ZoneMapModal";
import { OrderSuccess } from "./OrderSuccess";
import { Toast } from "./Toast";
import { dismissBroadcast, openAuth, useJala } from "./store";
import type { View } from "./store";

/** Bingkai setiap layar JalaLaot: navbar, banner adat, siaran darurat, konten, footer, dan modal. */
export function Shell({
  view,
  onNavigate,
  className = "bg-white",
  children,
}: {
  view: View;
  onNavigate?: (view: View) => void;
  className?: string;
  children: React.ReactNode;
}) {
  const s = useJala();
  return (
    <div className={`flex min-h-screen flex-col ${className}`}>
      <Navbar view={view} onNavigate={onNavigate} />

      {/* Spanduk Siaran Peringatan Darurat Real-Time dari Panglima Laot */}
      {s.broadcastMsg && (
        <div
          role="alert"
          className="border-b border-coral-dark bg-coral text-white shadow-md"
        >
          <div className="mx-auto flex max-w-7xl items-start justify-between gap-3 px-4 py-3 sm:items-center sm:px-6">
            <div className="flex items-start gap-2.5 sm:items-center">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 animate-pulse items-center justify-center rounded-full bg-white/20 sm:mt-0">
                <Radio className="h-4 w-4 text-white" />
              </span>
              <div className="text-xs sm:text-sm">
                <span className="font-extrabold uppercase tracking-wider">
                  SIARAN DARURAT PANGLIMA LAOT
                  {s.broadcastAt
                    ? ` (${new Date(s.broadcastAt).toLocaleTimeString("id-ID", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })} WIB)`
                    : ""}
                  :{" "}
                </span>
                <span className="font-medium">{s.broadcastMsg}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dismissBroadcast()}
              title="Tutup peringatan"
              className="shrink-0 rounded-lg bg-white/15 p-1.5 text-white transition-colors hover:bg-white/25"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <AdatBanner
        on={s.adatDay}
        note={s.adatNote}
        variant={view === "seller" ? "seller" : "buyer"}
      />

      <div className="flex-1">{children}</div>

      <footer className="mt-auto border-t border-white/10 bg-ocean-deep text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-center sm:flex-row sm:px-6 sm:text-left">
          <p className="text-xs text-white/70 sm:text-sm">
            © 2026{" "}
            <strong className="font-bold text-white">JalaLaot Aceh</strong>.
            Sistem Peringatan Dini Cuaca Maritim &amp; Hukom Adat Panglima Laot.
          </p>
          <p className="text-xs text-white/50">
            Pantauan Gelombang Real-Time · Banda Aceh &amp; 23 Kabupaten/Kota
          </p>
        </div>
      </footer>

      <CartDrawer />
      <AuthModal onNavigate={onNavigate} />
      <ZoneMapModal />
      <OrderSuccess onNavigate={onNavigate} />
      <Toast />
    </div>
  );
}

/** Ditampilkan pada halaman akun ketika pengguna belum masuk. */
export function SignInPrompt({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <main className="mx-auto flex max-w-md flex-col items-center px-6 py-24 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-soft text-teal">
        {icon}
      </span>
      <h1 className="mt-5 text-2xl font-bold text-ink">{title}</h1>
      <p className="mt-2 text-sm text-muted">{body}</p>
      <div className="mt-6 flex gap-2">
        <button
          onClick={() => openAuth("login")}
          className="rounded-lg bg-coral px-6 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-coral-dark"
        >
          Masuk
        </button>
        <button
          onClick={() => openAuth("register")}
          className="rounded-lg border border-line bg-white px-6 py-3 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-mist"
        >
          Daftar
        </button>
      </div>
    </main>
  );
}

export function NoAccess({ onBack }: { onBack?: () => void }) {
  return (
    <main className="mx-auto flex max-w-md flex-col items-center px-6 py-24 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-adat-soft text-adat">
        <Lock className="h-7 w-7" />
      </span>
      <h1 className="mt-5 text-2xl font-bold text-ink">
        Akses khusus Admin Adat
      </h1>
      <p className="mt-2 text-sm text-muted">
        Panel ini hanya dapat dibuka oleh akun admin yang ditunjuk Founder/CEO.
      </p>
      <button
        onClick={onBack}
        className="mt-6 rounded-lg bg-ocean px-6 py-3 text-sm font-bold text-white transition-colors duration-150 hover:bg-ocean-deep"
      >
        Kembali ke Beranda
      </button>
    </main>
  );
}
