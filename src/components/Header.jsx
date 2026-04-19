import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    function onClick(e) {
      if (!wrapRef.current?.contains(e.target)) setOpen(false);
    }
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function linkClass({ isActive }) {
    return "nav-link" + (isActive ? " nav-link--current" : "");
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="site-mark-link">
          <p className="site-mark">Weekly Menu</p>
        </Link>
        <div className="nav-wrap" ref={wrapRef}>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-nav-dropdown"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span className="nav-toggle-bars" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
          {open && (
            <div id="site-nav-dropdown" className="nav-dropdown">
              <nav className="nav-menu" aria-label="Site">
                <NavLink
                  to="/"
                  end
                  className={linkClass}
                  onClick={() => setOpen(false)}
                >
                  Weekly plan
                </NavLink>
                <NavLink
                  to="/recipes"
                  className={linkClass}
                  onClick={() => setOpen(false)}
                >
                  Recipe cards
                </NavLink>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
