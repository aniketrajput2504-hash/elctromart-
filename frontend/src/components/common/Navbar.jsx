import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Bell, Cpu, LogOut, ScanSearch, Store } from 'lucide-react';
import useAuth from '../../hooks/useAuth';
import { checkAiHealth } from '../../services/aiService';
import * as notificationService from '../../services/notificationService';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [aiOnline, setAiOnline] = useState(false);
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    let active = true;
    checkAiHealth().then((res) => {
      if (active) setAiOnline(Boolean(res.online));
    });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!user) {
      setUnread(0);
      return;
    }
    let active = true;
    notificationService.getMine(user.id).then((list) => {
      if (active) setUnread(list.filter((n) => !n.read).length);
    });
    return () => { active = false; };
  }, [user]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="row-gap">
        <Link to={user ? `/${user.role}` : '/'} className="brand">
          <img src="/logo.svg" alt="" width="28" height="28" />
          ElectroMart
          <span className="brand-tag">AI</span>
        </Link>

        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/explore" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <Store size={15} /> Catalog
          </NavLink>
          <NavLink to="/identify" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <ScanSearch size={15} /> AI Identifier
          </NavLink>
        </nav>
      </div>

      <div className="nav-right">
        <Link
          to="/identify"
          className={`ai-pill ${aiOnline ? 'online' : ''}`}
          title={aiOnline ? 'CLIP Vision AI backend connected' : 'CLIP server offline — local fallback active'}
        >
          <span className="ai-dot" />
          <Cpu size={13} />
          {aiOnline ? 'AI Vision Ready' : 'AI Demo Mode'}
        </Link>

        {user ? (
          <>
            <Link to={`/${user.role}/notifications`} className="notif-btn" aria-label="Notifications">
              <Bell size={17} />
              {unread > 0 && <span className="notif-count">{unread}</span>}
            </Link>
            <span className="who">
              {user.name} <span className="badge blue">{user.role}</span>
            </span>
            <button type="button" className="btn btn-ghost" onClick={handleLogout}>
              <LogOut size={15} /> Log out
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="nav-link">Log in</Link>
            <Link to="/register" className="btn btn-primary">Get started</Link>
          </>
        )}
      </div>
    </header>
  );
}
