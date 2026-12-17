import React, { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";

const projects = [
  { title: "Residência contemporânea", category: "Residencial", image: "projeto-01.jpg" },
  { title: "Edifício institucional", category: "Institucional", image: "projeto-02.jpg" },
  { title: "Casa de campo", category: "Residencial", image: "projeto-03.jpg" },
  { title: "Espaço cultural", category: "Cultural", image: "projeto-04.jpg" },
  { title: "Projeto urbano", category: "Urbanismo", image: "projeto-05.jpg" },
  { title: "Interiores", category: "Interiores", image: "projeto-06.jpg" },
];

const mediaItems = [
  { title: "Publicação / notícia 01", image: "projeto-01.jpg" },
  { title: "Publicação / notícia 02", image: "projeto-02.jpg" },
  { title: "Publicação / notícia 03", image: "projeto-03.jpg" },
  { title: "Publicação / notícia 04", image: "projeto-04.jpg" },
  { title: "Publicação / notícia 05", image: "projeto-05.jpg" },
  { title: "Publicação / notícia 06", image: "projeto-06.jpg" },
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

function Header({ darkMode, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 80) {
        setHeaderHidden(false);
      } else if (currentScrollY > lastScrollY + 6 && currentScrollY > 80 && !menuOpen) {
        setHeaderHidden(true);
      }

      lastScrollY = currentScrollY;
    };

    const handleMouseMove = (event) => {
      if (event.clientY <= 80) {
        setHeaderHidden(false);
      }
    };

    if (menuOpen) {
      setHeaderHidden(false);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [menuOpen]);

  return (
    <header className={`site-header${headerHidden ? " header-hidden" : ""}`}>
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
        <button
          className={`theme-toggle${darkMode ? " dark-active" : ""}`}
          type="button"
          aria-pressed={darkMode}
          aria-label={darkMode ? "Ativar modo claro" : "Ativar modo escuro"}
          onClick={onToggleTheme}
        >
          <span className="theme-toggle-track" aria-hidden="true">
            <span className="theme-toggle-image">
              <svg className="theme-icon theme-icon-sun" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
              </svg>
              <svg className="theme-icon theme-icon-moon" viewBox="0 0 24 24">
                <path d="M20.8 15.2A8.8 8.8 0 0 1 8.8 3.2a8.8 8.8 0 1 0 12 12Z" />
              </svg>
            </span>
          </span>
        </button>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <span>© Sabino José Cunha Garcia</span>
      <span>Fotos ilustrativas para demonstração</span>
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

function ArchitectureImage({ file, alt, fallback }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <ImagePlaceholder>{fallback}</ImagePlaceholder>;
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/images/${file}`}
      alt={alt}
      onError={() => setFailed(true)}
    />
  );
}

function ProjectGrid() {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <article className="project-card" key={project.title}>
          <div className="project-card-inner">
            <div className="card">
              <ArchitectureImage
                file={project.image}
                alt={`Imagem ilustrativa de ${project.title.toLowerCase()}`}
                fallback="Imagem ilustrativa — substituir pela foto do projeto"
              />
              <div className="card-info">
                <h3>{project.title}</h3>
                <p>{project.category}</p>
              </div>
            </div>
            <div className="project-meta">
              <h3>{project.title}</h3>
              <span>{project.category}</span>
            </div>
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
          <ArchitectureImage
            file="hero.jpg"
            alt="Edifício contemporâneo de arquitetura moderna"
            fallback="Imagem principal — substituir pela foto do projeto"
          />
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
      <section className="section">
        <div className="hero-image">
          <ArchitectureImage
            file="sobre.jpg"
            alt="Interior residencial contemporâneo com iluminação natural"
            fallback="Imagem ilustrativa de arquitetura"
          />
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
            <article className="editorial-card" key={item.title}>
              <div className="editorial-card-inner">
                <div className="card">
                  <ArchitectureImage
                    file={item.image}
                    alt={`Imagem ilustrativa de arquitetura para ${item.title.toLowerCase()}`}
                    fallback="Imagem da publicação — substituir imagem"
                  />
                  <div className="card-info">
                    <h3>{item.title}</h3>
                    <p>Insira aqui o resumo, a fonte e a data da publicação.</p>
                  </div>
                </div>
                <div className="editorial-meta">
                  <h3>{item.title}</h3>
                  <p>Insira aqui o resumo, a fonte e a data da publicação.</p>
                </div>
              </div>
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
      <section className="section">
        <div className="contact-image">
          <ArchitectureImage
            file="contato.jpg"
            alt="Detalhe de arquitetura contemporânea"
            fallback="Imagem ilustrativa de arquitetura"
          />
        </div>
      </section>
    </main>
  );
}

function App() {
  const location = useLocation();
  const [darkMode, setDarkMode] = useState(
    () => window.localStorage.getItem("sabino-theme") !== "light",
  );

  useEffect(() => {
    document.title = pageTitles[location.pathname] ?? "Sabino Arquitetura";
  }, [location.pathname]);

  useEffect(() => {
    const theme = darkMode ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("sabino-theme", theme);
  }, [darkMode]);

  return (
    <>
      <Header
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode((enabled) => !enabled)}
      />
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
