import React, { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";

const projects = [
  { title: "Residência contemporânea", category: "Residencial" },
  { title: "Edifício institucional", category: "Institucional" },
  { title: "Casa de campo", category: "Residencial" },
  { title: "Espaço cultural", category: "Cultural" },
  { title: "Projeto urbano", category: "Urbanismo" },
  { title: "Interiores", category: "Interiores" },
];

const mediaItems = [
  "Publicação / notícia 01",
  "Publicação / notícia 02",
  "Publicação / notícia 03",
  "Publicação / notícia 04",
  "Publicação / notícia 05",
  "Publicação / notícia 06",
];

const pageTitles = {
  "/": "Sabino Arquitetura",
  "/index.html": "Sabino Arquitetura",
  "/projetos.html": "Projetos | Sabino Arquitetura",
  "/escritorio.html": "Sobre Sabino | Sabino Arquitetura",
  "/midia.html": "Mídia | Sabino Arquitetura",
  "/contato.html": "Contato | Sabino Arquitetura",
};

const navigation = [
  { to: "/projetos.html", label: "Projetos" },
  { to: "/escritorio.html", label: "Sobre Sabino" },
  { to: "/midia.html", label: "Mídia" },
  { to: "/contato.html", label: "Contato" },
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="site-header">
      <Link className="brand" to="/index.html" aria-label="Sabino Arquitetura — início">
        SABINO
        <small>ARQUITETURA</small>
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        onClick={() => setMenuOpen((opened) => !opened)}
      >
        {menuOpen ? "FECHAR" : "MENU"}
      </button>
      <nav className={`nav${menuOpen ? " open" : ""}`} aria-label="Navegação principal">
        {navigation.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>© Sabino José Cunha Garcia</span>
      <span>Sabino José Cunha Garcia</span>
    </footer>
  );
}

function PageTitle({ eyebrow, children }) {
  return (
    <section className="page-title">
      <div className="eyebrow">{eyebrow}</div>
      <h1>{children}</h1>
    </section>
  );
}

function ImagePlaceholder({ children }) {
  return <div className="image-placeholder">{children}</div>;
}

function ProjectImage({ index, alt }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <ImagePlaceholder>Imagem do projeto — substituir imagem</ImagePlaceholder>;
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/images/projeto-${String(index).padStart(2, "0")}.jpg`}
      alt={alt}
      onError={() => setFailed(true)}
    />
  );
}

function ProjectGrid() {
  return (
    <div className="project-grid">
      {projects.map((project, index) => (
        <article className="project-card" key={project.title}>
          <div className="project-thumb">
            <ProjectImage index={index + 1} alt={project.title} />
          </div>
          <div className="project-meta">
            <h3>{project.title}</h3>
            <span>{project.category}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

function HomePage() {
  return (
    <main>
      <section className="hero">
        <div className="eyebrow">Sabino José Cunha Garcia · Arquitetura</div>
        <h1>Espaços que dialogam com o tempo, a paisagem e as pessoas.</h1>
        <div className="hero-image">
          <ImagePlaceholder>
            Imagem principal / projeto em destaque — substituir imagem
          </ImagePlaceholder>
        </div>
      </section>
      <section className="section">
        <div className="section-head">
          <h2>Projetos selecionados</h2>
          <Link to="/projetos.html">Ver todos os projetos</Link>
        </div>
        <ProjectGrid />
      </section>
      <section className="section">
        <div className="intro-grid">
          <div className="eyebrow">Sobre Sabino</div>
          <p>
            Conheça Sabino José Cunha Garcia, seu trabalho e seu portfólio de
            projetos.
          </p>
        </div>
      </section>
    </main>
  );
}

function ProjectsPage() {
  return (
    <main>
      <PageTitle eyebrow="Portfólio">Projetos</PageTitle>
      <section className="section">
        <ProjectGrid />
      </section>
    </main>
  );
}

function OfficePage() {
  return (
    <main>
      <PageTitle eyebrow="Informações pessoais">Sabino José Cunha Garcia</PageTitle>
      <section className="section">
        <div className="intro-grid">
          <div className="eyebrow">Sobre Sabino</div>
          <p className="page-copy">
            Esta página reúne as informações e o portfólio de Sabino José Cunha
            Garcia.
          </p>
        </div>
      </section>
    </main>
  );
}

function MediaPage() {
  return (
    <main>
      <PageTitle eyebrow="Publicações e notícias">Mídia</PageTitle>
      <section className="section">
        <div className="editorial-grid">
          {mediaItems.map((item) => (
            <article className="editorial-card" key={item}>
              <div className="project-thumb">
                <ImagePlaceholder>
                  Imagem da publicação — substituir imagem
                </ImagePlaceholder>
              </div>
              <h3>{item}</h3>
              <p>Insira aqui o resumo, a fonte e a data da publicação.</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function ContactPage() {
  return (
    <main>
      <PageTitle eyebrow="Fale conosco">Contato</PageTitle>
      <section className="section">
        <div className="intro-grid">
          <div className="eyebrow">Contato direto</div>
          <p className="page-copy">
            Entre em contato com Sabino José Cunha Garcia.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="contact-grid">
          <div>
            <h3>Endereço</h3>
            <p>
              Rua Xavier da Silveira, 45, apto. 503
              <br />
              Copacabana, Rio de Janeiro — RJ
              <br />
              CEP 22061-010
            </p>
          </div>
          <div>
            <h3>Celular</h3>
            <p>
              <a href="tel:+5521999647823">(21) 99964-7823</a>
            </p>
          </div>
          <div>
            <h3>Telefone</h3>
            <p>
              <a href="tel:+552122478837">(21) 2247-8837</a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function App() {
  const location = useLocation();

  useEffect(() => {
    document.title = pageTitles[location.pathname] ?? "Sabino Arquitetura";
  }, [location.pathname]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/index.html" element={<HomePage />} />
        <Route path="/projetos.html" element={<ProjectsPage />} />
        <Route path="/escritorio.html" element={<OfficePage />} />
        <Route path="/midia.html" element={<MediaPage />} />
        <Route path="/contato.html" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
