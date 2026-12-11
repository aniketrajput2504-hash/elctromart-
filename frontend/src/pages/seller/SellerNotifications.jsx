import { useEffect, useState } from 'react';
import { Bell } from 'lucide-react';
import Loader from '../../components/common/Loader';
import useAuth from '../../hooks/useAuth';
import * as notificationService from '../../services/notificationService';

export default function SellerNotifications() {
  const { user } = useAuth();
  const [items, setItems] = useState(null);

  useEffect(() => {
    notificationService.getMine(user.id).then((list) => {
      setItems(list);
      notificationService.markAllRead(user.id);
    });
  }, [user.id]);

  if (!items) return <Loader label="Loading notifications" />;

  return (
    <div>
      <div className="page-head">
        <div>
          <h1>Notifications</h1>
          <p>Alerts for new buyer component requests and accepted quotes.</p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="empty">
          <Bell size={26} color="#64748b" />
          <p className="muted">Nothing yet. New buyer requests will appear here.</p>
        </div>
      ) : (
        <ul className="notif-list">
          {items.map((n) => (
            <li key={n.id} className={n.read ? '' : 'unread'}>
              <span>{n.text}</span>
              <small>{new Date(n.createdAt).toLocaleString()}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
