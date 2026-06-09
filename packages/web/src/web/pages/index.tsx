import { useEffect, useRef } from "react";
import { ShoppingBag } from "lucide-react";

/* ─── Scroll Reveal Hook ─── */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* ─── Gold Rule ─── */
function GoldRule() {
  return <hr className="gold-rule" />;
}

/* ─── NAV ─── */
function Nav() {
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "var(--bg)",
        borderBottom: "1px solid var(--border)",
        padding: "0 40px",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      {/* Logo */}
      <div
        style={{
          fontFamily: "'Cormorant Garamond', Georgia, serif",
          fontSize: "18px",
          fontWeight: 500,
          letterSpacing: "0.12em",
          fontVariant: "small-caps",
          color: "var(--text)",
        }}
      >
        bracelet-shop
      </div>

      {/* Links */}
      <div style={{ display: "flex", gap: "40px" }}>
        {["Collections", "À propos", "Contact"].map((l) => (
          <a key={l} href={`#${l.toLowerCase().replace(" ", "")}`} className="nav-label gold-link">
            {l}
          </a>
        ))}
      </div>

      {/* Cart */}
      <div style={{ cursor: "pointer", position: "relative" }}>
        <ShoppingBag size={18} strokeWidth={1.2} color="var(--text)" />
        <span
          style={{
            position: "absolute",
            top: "-6px",
            right: "-8px",
            background: "var(--gold)",
            color: "#fff",
            width: "14px",
            height: "14px",
            borderRadius: "50%",
            fontSize: "9px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "Inter, sans-serif",
            fontWeight: 400,
          }}
        >
          0
        </span>
      </div>
    </nav>
  );
}

/* ─── HERO ─── */
function Hero() {
  return (
    <section
      style={{
        background: "var(--white)",
        minHeight: "92vh",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        alignItems: "center",
      }}
    >
      {/* Left — Typography */}
      <div
        style={{
          padding: "80px 60px 80px 80px",
          display: "flex",
          flexDirection: "column",
          gap: "32px",
        }}
      >
        <p
          className="reveal"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontVariant: "small-caps",
            fontSize: "11px",
            letterSpacing: "0.25em",
            color: "var(--text-light)",
          }}
        >
          Nouvelle Collection — Printemps 2025
        </p>

        <h1
          className="reveal reveal-delay-1"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontWeight: 400,
            fontSize: "clamp(52px, 6vw, 88px)",
            lineHeight: 1.0,
            color: "var(--text)",
            letterSpacing: "-0.02em",
          }}
        >
          Chaque bracelet
          <br />
          est une
          <br />
          décision.
        </h1>

        <p
          className="reveal reveal-delay-2"
          style={{
            color: "var(--text-light)",
            fontSize: "14px",
            maxWidth: "320px",
            lineHeight: 1.8,
            fontWeight: 300,
          }}
        >
          Pièces fabriquées à la main. Matières nobles. Livraison offerte dès 60&nbsp;€.
        </p>

        <div className="reveal reveal-delay-3" style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <a
            href="#collections"
            style={{
              background: "var(--text)",
              color: "#FAF8F5",
              padding: "13px 32px",
              fontFamily: "'Cormorant Garamond', serif",
              fontVariant: "small-caps",
              fontSize: "12px",
              letterSpacing: "0.2em",
              textDecoration: "none",
              transition: "background 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#333")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--text)")}
          >
            Voir les collections
          </a>
          <a
            href="#produits"
            className="gold-link"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontVariant: "small-caps",
              fontSize: "12px",
              letterSpacing: "0.2em",
              color: "var(--text-light)",
            }}
          >
            Nos pièces →
          </a>
        </div>
      </div>

      {/* Right — Image */}
      <div
        style={{
          height: "92vh",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=900&q=85&auto=format&fit=crop"
          alt="Bracelet doré sur poignet"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            display: "block",
          }}
        />
        {/* Price overlay */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "40px",
            background: "rgba(250,248,245,0.92)",
            padding: "16px 24px",
          }}
        >
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontVariant: "small-caps",
              fontSize: "11px",
              letterSpacing: "0.2em",
              color: "var(--text-light)",
              marginBottom: "4px",
            }}
          >
            Jonc Or 18K
          </p>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "22px",
              fontWeight: 400,
              color: "var(--text)",
            }}
          >
            290 €
          </p>
        </div>
      </div>
    </section>
  );
}

/* ─── COLLECTIONS ─── */
const collections = [
  {
    id: "or",
    label: "Or",
    subtitle: "Chaînes fines, joncs, manchettes",
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "argent",
    label: "Argent",
    subtitle: "Joncs, maillons, fils",
    img: "https://images.unsplash.com/photo-1573408301185-9519f94ae1a1?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "perles",
    label: "Perles",
    subtitle: "Perles naturelles, cordons",
    img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80&auto=format&fit=crop",
  },
  {
    id: "cuir",
    label: "Cuir",
    subtitle: "Bracelets tressés, boucles",
    img: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80&auto=format&fit=crop",
  },
];

function Collections() {
  return (
    <section id="collections" style={{ padding: "96px 80px" }}>
      <div className="reveal" style={{ marginBottom: "64px" }}>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontVariant: "small-caps",
            fontSize: "11px",
            letterSpacing: "0.25em",
            color: "var(--text-light)",
            marginBottom: "12px",
          }}
        >
          Nos Collections
        </p>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(36px, 4vw, 52px)",
            fontWeight: 400,
            color: "var(--text)",
          }}
        >
          Quatre matières. Une seule exigence.
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "24px",
        }}
      >
        {collections.map((c, i) => (
          <a
            key={c.id}
            href={`#${c.id}`}
            className={`reveal reveal-delay-${i + 1}`}
            style={{ textDecoration: "none", color: "var(--text)" }}
          >
            <div
              style={{ overflow: "hidden", marginBottom: "16px" }}
              onMouseEnter={(e) => {
                const img = e.currentTarget.querySelector("img") as HTMLImageElement;
                if (img) img.style.transform = "scale(1.04)";
              }}
              onMouseLeave={(e) => {
                const img = e.currentTarget.querySelector("img") as HTMLImageElement;
                if (img) img.style.transform = "scale(1)";
              }}
            >
              <img
                src={c.img}
                alt={c.label}
                style={{
                  width: "100%",
                  aspectRatio: "3/4",
                  objectFit: "cover",
                  display: "block",
                  transition: "transform 0.6s ease",
                }}
              />
            </div>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "20px",
                fontWeight: 400,
                marginBottom: "4px",
              }}
            >
              {c.label}
            </p>
            <p style={{ fontSize: "12px", color: "var(--text-light)", fontWeight: 300 }}>
              {c.subtitle}
            </p>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ─── PRODUCTS ─── */
const products = [
  {
    id: 1,
    name: "Jonc Or Fin",
    material: "Or 18K",
    price: "290 €",
    tag: "Bestseller",
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700&q=80&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Chaîne Maille Plate",
    material: "Argent 925",
    price: "145 €",
    tag: null,
    img: "https://images.unsplash.com/photo-1601121141418-a5a2d1e5b7e0?w=700&q=80&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Manchette Épurée",
    material: "Laiton doré",
    price: "185 €",
    tag: "Nouveau",
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=700&q=80&auto=format&fit=crop",
  },
];

function Products() {
  return (
    <section id="produits" style={{ padding: "0 80px 96px" }}>
      <div className="reveal" style={{ marginBottom: "56px" }}>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontVariant: "small-caps",
            fontSize: "11px",
            letterSpacing: "0.25em",
            color: "var(--text-light)",
            marginBottom: "12px",
          }}
        >
          Pièces sélectionnées
        </p>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(32px, 3.5vw, 48px)",
            fontWeight: 400,
            color: "var(--text)",
          }}
        >
          Fait pour durer.
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "32px",
        }}
      >
        {products.map((p, i) => (
          <div
            key={p.id}
            className={`reveal reveal-delay-${i + 1}`}
            style={{ cursor: "pointer" }}
          >
            <div
              style={{ position: "relative", overflow: "hidden", marginBottom: "20px" }}
              onMouseEnter={(e) => {
                const img = e.currentTarget.querySelector("img") as HTMLImageElement;
                if (img) img.style.transform = "scale(1.04)";
              }}
              onMouseLeave={(e) => {
                const img = e.currentTarget.querySelector("img") as HTMLImageElement;
                if (img) img.style.transform = "scale(1)";
              }}
            >
              <img
                src={p.img}
                alt={p.name}
                style={{
                  width: "100%",
                  aspectRatio: "4/5",
                  objectFit: "cover",
                  display: "block",
                  transition: "transform 0.6s ease",
                }}
              />
              {p.tag && (
                <span
                  style={{
                    position: "absolute",
                    top: "16px",
                    left: "16px",
                    background: "var(--bg)",
                    padding: "4px 10px",
                    fontFamily: "'Cormorant Garamond', serif",
                    fontVariant: "small-caps",
                    fontSize: "10px",
                    letterSpacing: "0.18em",
                    color: "var(--text)",
                  }}
                >
                  {p.tag}
                </span>
              )}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <div>
                <p
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    fontSize: "18px",
                    fontWeight: 400,
                    marginBottom: "3px",
                  }}
                >
                  {p.name}
                </p>
                <p style={{ fontSize: "12px", color: "var(--text-light)", fontWeight: 300 }}>
                  {p.material}
                </p>
              </div>
              <p
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  color: "var(--text)",
                }}
              >
                {p.price}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="reveal" style={{ textAlign: "center", marginTop: "64px" }}>
        <a
          href="#collections"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontVariant: "small-caps",
            fontSize: "12px",
            letterSpacing: "0.2em",
            color: "var(--text)",
            textDecoration: "none",
            borderBottom: "1px solid var(--gold)",
            paddingBottom: "2px",
          }}
        >
          Voir toutes les pièces
        </a>
      </div>
    </section>
  );
}

/* ─── MANIFESTO ─── */
function Manifesto() {
  return (
    <section
      style={{
        background: "var(--contrast)",
        padding: "120px 80px",
        textAlign: "center",
      }}
    >
      <GoldRule />
      <div style={{ padding: "80px 0" }}>
        <p
          className="reveal"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontVariant: "small-caps",
            fontSize: "11px",
            letterSpacing: "0.25em",
            color: "#888",
            marginBottom: "48px",
          }}
        >
          Notre philosophie
        </p>
        <blockquote
          className="reveal reveal-delay-1"
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontStyle: "italic",
            fontWeight: 300,
            fontSize: "clamp(32px, 4.5vw, 64px)",
            lineHeight: 1.15,
            color: "#FAF8F5",
            maxWidth: "900px",
            margin: "0 auto 56px",
            letterSpacing: "-0.01em",
          }}
        >
          "Un bracelet n'est pas un accessoire.
          <br />
          C'est une ponctuation sur la peau."
        </blockquote>
        <p
          className="reveal reveal-delay-2"
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "13px",
            fontWeight: 300,
            color: "#888",
            letterSpacing: "0.05em",
          }}
        >
          Chaque pièce est imaginée à Paris, fabriquée à la main.
        </p>
      </div>
      <GoldRule />
    </section>
  );
}

/* ─── REVIEWS ─── */
const reviews = [
  {
    text: "La qualité est remarquable. Je porte ce jonc tous les jours depuis six mois.",
    name: "Camille D.",
    city: "Paris",
  },
  {
    text: "Livraison rapide, emballage soigné. Un vrai bijou de maison.",
    name: "Sophie M.",
    city: "Lyon",
  },
  {
    text: "Exactement ce que je cherchais — discret, solide, élégant.",
    name: "Inès R.",
    city: "Bordeaux",
  },
];

function Reviews() {
  return (
    <section style={{ padding: "96px 80px", background: "var(--white)" }}>
      <div className="reveal" style={{ marginBottom: "64px", textAlign: "center" }}>
        <p
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontVariant: "small-caps",
            fontSize: "11px",
            letterSpacing: "0.25em",
            color: "var(--text-light)",
            marginBottom: "12px",
          }}
        >
          Avis clients
        </p>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: "clamp(28px, 3vw, 40px)",
            fontWeight: 400,
          }}
        >
          Ils portent nos pièces.
        </h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "48px" }}>
        {reviews.map((r, i) => (
          <div
            key={i}
            className={`reveal reveal-delay-${i + 1}`}
            style={{ borderTop: "1px solid var(--border)", paddingTop: "28px" }}
          >
            {/* Stars */}
            <div style={{ marginBottom: "16px", display: "flex", gap: "3px" }}>
              {[...Array(5)].map((_, j) => (
                <span key={j} style={{ color: "var(--gold)", fontSize: "12px" }}>★</span>
              ))}
            </div>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: "italic",
                fontSize: "17px",
                lineHeight: 1.6,
                color: "var(--text)",
                marginBottom: "20px",
              }}
            >
              "{r.text}"
            </p>
            <p style={{ fontSize: "12px", color: "var(--text-light)", fontWeight: 300, letterSpacing: "0.05em" }}>
              {r.name} — {r.city}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─── NEWSLETTER ─── */
function Newsletter() {
  return (
    <section style={{ padding: "96px 80px", borderTop: "1px solid var(--border)" }}>
      <div
        style={{
          maxWidth: "560px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <p
          className="reveal"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontVariant: "small-caps",
            fontSize: "11px",
            letterSpacing: "0.25em",
            color: "var(--text-light)",
            marginBottom: "20px",
          }}
        >
          Lettre de la maison
        </p>
        <h2
          className="reveal reveal-delay-1"
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontStyle: "italic",
            fontSize: "clamp(28px, 3vw, 40px)",
            fontWeight: 400,
            marginBottom: "12px",
          }}
        >
          Nouvelles pièces, en avant-première.
        </h2>
        <p
          className="reveal reveal-delay-2"
          style={{
            fontSize: "13px",
            color: "var(--text-light)",
            marginBottom: "40px",
            fontWeight: 300,
          }}
        >
          Pas de bruit. Uniquement les sorties, les éditions limitées.
        </p>
        <form
          className="reveal reveal-delay-3"
          style={{ display: "flex", gap: "0" }}
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="votre@email.fr"
            style={{
              flex: 1,
              padding: "13px 18px",
              border: "1px solid var(--border)",
              borderRight: "none",
              background: "transparent",
              fontFamily: "Inter, sans-serif",
              fontSize: "13px",
              fontWeight: 300,
              color: "var(--text)",
              outline: "none",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "13px 24px",
              background: "var(--text)",
              color: "var(--bg)",
              border: "none",
              fontFamily: "'Cormorant Garamond', serif",
              fontVariant: "small-caps",
              fontSize: "11px",
              letterSpacing: "0.2em",
              cursor: "pointer",
              transition: "background 0.2s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#333")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "var(--text)")}
          >
            S'inscrire
          </button>
        </form>
      </div>
    </section>
  );
}

/* ─── FOOTER ─── */
function Footer() {
  return (
    <footer
      style={{
        background: "var(--bg)",
        borderTop: "1px solid var(--border)",
        padding: "48px 80px",
      }}
    >
      <GoldRule />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr 1fr",
          gap: "40px",
          padding: "48px 0 40px",
        }}
      >
        <div>
          <p
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "16px",
              fontWeight: 500,
              fontVariant: "small-caps",
              letterSpacing: "0.12em",
              marginBottom: "16px",
            }}
          >
            bracelet-shop
          </p>
          <p style={{ fontSize: "12px", color: "var(--text-light)", lineHeight: 1.8, fontWeight: 300 }}>
            Bijoux fabriqués à la main.<br />
            Paris, France.
          </p>
        </div>
        {[
          {
            title: "Collections",
            links: ["Or", "Argent", "Perles", "Cuir"],
          },
          {
            title: "Informations",
            links: ["À propos", "Livraison", "Retours", "Contact"],
          },
          {
            title: "Légal",
            links: ["CGV", "Confidentialité", "Mentions légales"],
          },
        ].map((col) => (
          <div key={col.title}>
            <p
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontVariant: "small-caps",
                fontSize: "11px",
                letterSpacing: "0.2em",
                color: "var(--text-light)",
                marginBottom: "16px",
              }}
            >
              {col.title}
            </p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
              {col.links.map((l) => (
                <li key={l}>
                  <a
                    href="#"
                    className="gold-link"
                    style={{ fontSize: "13px", color: "var(--text)", fontWeight: 300 }}
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <GoldRule />
      <p
        style={{
          marginTop: "28px",
          fontSize: "11px",
          color: "var(--text-light)",
          fontWeight: 300,
          textAlign: "center",
          letterSpacing: "0.05em",
        }}
      >
        © 2025 bracelet-shop.fr — Tous droits réservés
      </p>
    </footer>
  );
}

/* ─── PAGE ─── */
export default function Index() {
  useScrollReveal();

  return (
    <div style={{ background: "var(--bg)", minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <GoldRule />
      <Collections />
      <GoldRule />
      <Products />
      <Manifesto />
      <Reviews />
      <Newsletter />
      <Footer />
    </div>
  );
}
