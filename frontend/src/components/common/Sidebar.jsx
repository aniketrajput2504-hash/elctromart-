import { NavLink } from 'react-router-dom';
import {
  Bell,
  ClipboardList,
  Inbox,
  LayoutDashboard,
  Package,
  PlusCircle,
  ScanSearch,
  Send,
} from 'lucide-react';
import useAuth from '../../hooks/useAuth';

const LINKS = {
  buyer: [
    ['/buyer', 'Dashboard', LayoutDashboard, true],
    ['/buyer/search', 'Find & AI Scan', ScanSearch, false],
    ['/buyer/request/new', 'Post Request', Send, false],
    ['/buyer/requests', 'My Requests', ClipboardList, false],
    ['/buyer/notifications', 'Notifications', Bell, false],
  ],
  seller: [
    ['/seller', 'Dashboard', LayoutDashboard, true],
    ['/seller/add', 'Add Component', PlusCircle, false],
    ['/seller/inventory', 'Inventory', Package, false],
    ['/seller/requests', 'Buyer Requests', Inbox, false],
    ['/seller/notifications', 'Notifications', Bell, false],
  ],
};

export default function Sidebar() {
  const { user } = useAuth();
  const portalName = user.role === 'buyer' ? 'Buyer Workspace' : 'Seller Workspace';

  return (
    <aside className="sidebar" aria-label="Portal navigation">
      <div className="sidebar-label">{portalName}</div>
      {LINKS[user.role].map(([to, label, Icon, end]) => (
        <NavLink key={to} to={to} end={end} className={({ isActive }) => (isActive ? 'active' : '')}>
          <span className="sidebar-link-main">
            <Icon size={17} />
            {label}
          </span>
        </NavLink>
      ))}
    </aside>
  );
}
