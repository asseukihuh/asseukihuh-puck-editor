"use client";

import Link from "next/link";

export default function Home() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Navigation */}
      <nav style={{ padding: "20px 40px", borderBottom: "1px solid #e5e7eb", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1 style={{ fontSize: "24px", fontWeight: "700", margin: 0, color: "#111827" }}>🎨 Puck</h1>
        <div style={{ display: "flex", gap: "16px" }}>
          <a href="https://puckeditor.com/docs" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "none", color: "#374151", fontSize: "14px", fontWeight: "500" }}>Docs</a>
          <Link href="/edit" style={{ padding: "8px 16px", backgroundColor: "#0070f3", color: "white", borderRadius: "6px", textDecoration: "none", fontSize: "14px", fontWeight: "500" }}>
            Commencer
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 40px", textAlign: "center", backgroundColor: "#f9fafb" }}>
        <div style={{ maxWidth: "800px" }}>
          <h2 style={{ fontSize: "56px", fontWeight: "800", margin: "0 0 24px 0", color: "#111827", lineHeight: "1.2" }}>
            Éditeur Visuel Pour React
          </h2>
          <p style={{ fontSize: "18px", color: "#6b7280", margin: "0 0 40px 0", lineHeight: "1.6" }}>
            Créez des pages web magnifiques sans coder. Drag & drop, édition en temps réel, et déploiement instantané.
          </p>
          <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/edit" style={{ padding: "12px 32px", backgroundColor: "#0070f3", color: "white", borderRadius: "8px", textDecoration: "none", fontSize: "16px", fontWeight: "600", transition: "all 0.2s" }}>
              Essayer Maintenant
            </Link>
            <a href="https://puckeditor.com" target="_blank" rel="noopener noreferrer" style={{ padding: "12px 32px", backgroundColor: "white", color: "#0070f3", border: "2px solid #0070f3", borderRadius: "8px", textDecoration: "none", fontSize: "16px", fontWeight: "600", transition: "all 0.2s" }}>
              En Savoir Plus
            </a>
          </div>
        </div>
      </section>

      {/* Features Preview */}
      <section style={{ padding: "80px 40px", backgroundColor: "white" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h3 style={{ fontSize: "36px", fontWeight: "700", textAlign: "center", margin: "0 0 60px 0", color: "#111827" }}>
            Pourquoi Choisir Puck ?
          </h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "40px" }}>
            {[
              { icon: "✨", title: "Drag & Drop", desc: "Interface intuitive pour construire sans coder" },
              { icon: "⚛️", title: "React Native", desc: "Composants React personnalisés et extensibles" },
              { icon: "🎨", title: "Responsive", desc: "Design automatiquement adaptatif sur tous les appareils" },
              { icon: "⚡", title: "Ultra Rapide", desc: "Powered by Next.js 16 et TypeScript" },
              { icon: "💾", title: "Persistant", desc: "Sauvegarde automatique dans localStorage" },
              { icon: "🔓", title: "Open Source", desc: "MIT license, communauté active" }
            ].map((feature, i) => (
              <div key={i} style={{ padding: "32px", borderRadius: "12px", backgroundColor: "#f9fafb", border: "1px solid #e5e7eb" }}>
                <div style={{ fontSize: "40px", marginBottom: "16px" }}>{feature.icon}</div>
                <h4 style={{ fontSize: "18px", fontWeight: "600", margin: "0 0 8px 0", color: "#111827" }}>{feature.title}</h4>
                <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section style={{ padding: "80px 40px", backgroundColor: "#f9fafb", textAlign: "center" }}>
        <div style={{ maxWidth: "600px", margin: "0 auto" }}>
          <h3 style={{ fontSize: "36px", fontWeight: "700", margin: "0 0 24px 0", color: "#111827" }}>
            Prêt à Commencer ?
          </h3>
          <p style={{ fontSize: "16px", color: "#6b7280", margin: "0 0 40px 0" }}>
            Créez votre première page en quelques minutes avec notre éditeur visuel intuitif.
          </p>
          <Link href="/edit" style={{ display: "inline-block", padding: "12px 32px", backgroundColor: "#0070f3", color: "white", borderRadius: "8px", textDecoration: "none", fontSize: "16px", fontWeight: "600" }}>
            Ouvrir l'Éditeur
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ padding: "40px", textAlign: "center", borderTop: "1px solid #e5e7eb", backgroundColor: "white" }}>
        <p style={{ color: "#6b7280", fontSize: "14px", margin: 0 }}>
          Créé avec ❤️ en utilisant <a href="https://puckeditor.com" target="_blank" rel="noopener noreferrer" style={{ color: "#0070f3", textDecoration: "none" }}>Puck</a> et <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer" style={{ color: "#0070f3", textDecoration: "none" }}>Next.js</a>
        </p>
      </footer>
    </div>
  );
}
