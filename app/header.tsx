import { NavLink } from "react-router";
import { Brand } from './brand';
import { DoorOpen, Menu, X } from "lucide-react";
import {useState} from 'react';

export default function Header({ onSignOut }: { onSignOut?: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <Brand />
      <button className="mobile-menu-button icon-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
        {menuOpen ? <X /> : <Menu />}
      </button>
      <nav className={`main-nav${menuOpen ? " nav-open" : ""}`}>
        <NavLink to="/home" onClick={() => setMenuOpen(false)}>Discover</NavLink>
        <NavLink to="/library" onClick={() => setMenuOpen(false)}>The Library</NavLink>
        <a href="/home#collections" onClick={() => setMenuOpen(false)}>Collections</a>
        <button className="nav-signout" onClick={onSignOut}>Leave <DoorOpen size={14} /></button>
      </nav>
    </header>
  );
}