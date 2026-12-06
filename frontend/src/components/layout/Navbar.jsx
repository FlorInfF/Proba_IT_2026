import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { twJoin } from "tailwind-merge";
import closeIcon from "../../assets/close_icon.svg";
import hamburgerIcon from "../../assets/hamburger_menu.svg";
import logoSmall from "../../assets/logo_small.svg";
import { useAuth } from "../../features/auth/AuthContext";
import Button from "../ui/Button";
import Container from "../ui/Container";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    setMenuOpen(false);
    navigate("/login");
  }

  const navLinkClass = (target) =>
    twJoin(
      "bg-transparent drop-shadow-none hover:bg-white/10",
      pathname === target && "border-2 border-white"
    );

  return (
    <Container className="relative z-30 rounded-b-3xl rounded-t-none px-6 py-4 md:px-10">
      <div className="flex items-center justify-between">
        <Link to="/" onClick={() => setMenuOpen(false)} className="shrink-0">
          <img src={logoSmall} alt="Vlog IT" className="h-8 w-auto" />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-3 md:inline-flex">
          <Link to="/vlogs">
            <Button label="Search" className={navLinkClass("/vlogs")} />
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/profile">
                <Button label="Profile" className={navLinkClass("/profile")} />
              </Link>
              <Button
                label="Logout"
                onClick={handleLogout}
                className="bg-transparent drop-shadow-none hover:bg-white/10"
              />
            </>
          ) : (
            <>
              <Link to="/login">
                <Button label="Login" className={navLinkClass("/login")} />
              </Link>
              <Link to="/register">
                <Button label="Register" className={navLinkClass("/register")} />
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="rounded-lg p-2 hover:bg-white/10 md:hidden"
        >
          <img
            src={menuOpen ? closeIcon : hamburgerIcon}
            alt=""
            className="h-6 w-6 brightness-0 invert"
          />
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="mt-4 flex flex-col gap-2 border-t border-white/20 pt-4 md:hidden">
          <Link to="/vlogs" onClick={() => setMenuOpen(false)}>
            <Button label="Search" className={twJoin("w-full", navLinkClass("/vlogs"))} />
          </Link>

          {isAuthenticated ? (
            <>
              <Link to="/profile" onClick={() => setMenuOpen(false)}>
                <Button label="Profile" className={twJoin("w-full", navLinkClass("/profile"))} />
              </Link>
              <Button
                label="Logout"
                onClick={handleLogout}
                className="w-full bg-transparent drop-shadow-none hover:bg-white/10"
              />
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                <Button label="Login" className={twJoin("w-full", navLinkClass("/login"))} />
              </Link>
              <Link to="/register" onClick={() => setMenuOpen(false)}>
                <Button label="Register" className={twJoin("w-full", navLinkClass("/register"))} />
              </Link>
            </>
          )}
        </div>
      )}
    </Container>
  );
}
