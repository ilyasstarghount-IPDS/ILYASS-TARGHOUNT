
import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <header className={scrolled ? "navbar navbar-scroll" : "navbar"}>

      <Link to="/" className="logo" onClick={closeMenu}>
        Ilyass<span>.</span>
      </Link>

      <nav className={open ? "nav active" : "nav"}>

        <Link to="/" onClick={closeMenu}>Accueil</Link>

        <Link to="/about" onClick={closeMenu}>À propos</Link>

        <Link to="/services" onClick={closeMenu}>Services</Link>

        <Link to="/skills" onClick={closeMenu}>Compétences</Link>

        <Link to="/projects" onClick={closeMenu}>Projets</Link>

        <Link to="/experience" onClick={closeMenu}>Parcours</Link>

        <Link to="/contact" onClick={closeMenu}>Contact</Link>

      </nav>

      <a
        href="/CV_Ilyass_Targhount.pdf"
        download="CV_Ilyass_Targhount.pdf"
        className="cv-btn"
      >
        <Download size={18} />
        Télécharger mon CV
      </a>

      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
        aria-label="Menu"
      >
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>

    </header>
  );
}

export default Navbar;
