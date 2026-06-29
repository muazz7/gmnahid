import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin — Asking For A Date",
  description: "Admin panel for managing date invitations.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen relative" style={{ background: '#f5f0eb' }}>
      {/* Noise texture for organic feel */}
      <div aria-hidden="true" className="noise-overlay" />

      {/* Pastel gradient mesh */}
      <div aria-hidden="true" className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
        <div className="orb orb-5" />
      </div>

      {/* Content */}
      <main className="relative z-10 flex-1 flex flex-col">
        {children}
      </main>
    </div>
  );
}
