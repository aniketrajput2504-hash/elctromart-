import { Link, Outlet, Route, Routes } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import Footer from '../components/common/Footer';
import ProtectedRoute from '../components/common/ProtectedRoute';

import Home from '../pages/public/Home';
import Login from '../pages/public/Login';
import Register from '../pages/public/Register';
import ExploreCatalog from '../pages/public/ExploreCatalog';
import AiIdentifier from '../pages/public/AiIdentifier';

import BuyerDashboard from '../pages/buyer/BuyerDashboard';
import ComponentSearch from '../pages/buyer/ComponentSearch';
import SearchResults from '../pages/buyer/SearchResults';
import ProductDetails from '../pages/buyer/ProductDetails';
import CreateRequest from '../pages/buyer/CreateRequest';
import MyRequests from '../pages/buyer/MyRequests';
import BuyerNotifications from '../pages/buyer/BuyerNotifications';

import SellerDashboard from '../pages/seller/SellerDashboard';
import AddComponent from '../pages/seller/AddComponent';
import Inventory from '../pages/seller/Inventory';
import IncomingRequests from '../pages/seller/IncomingRequests';
import SendQuote from '../pages/seller/SendQuote';
import SellerNotifications from '../pages/seller/SellerNotifications';

function PublicLayout() {
  return (
    <>
      <Navbar />
      <main className="page"><Outlet /></main>
      <Footer />
    </>
  );
}

function DashboardLayout() {
  return (
    <>
      <Navbar />
      <div className="shell">
        <Sidebar />
        <main className="shell-main"><Outlet /></main>
      </div>
    </>
  );
}

function NotFound() {
  return (
    <div className="container">
      <div className="empty">
        <h2>Page not found</h2>
        <p className="muted">The page you requested does not exist or has moved.</p>
        <Link to="/" className="btn btn-primary">Back to Home</Link>
      </div>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<ExploreCatalog />} />
        <Route path="/identify" element={<AiIdentifier />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<ProtectedRoute role="buyer" />}>
        <Route element={<DashboardLayout />}>
          <Route path="/buyer" element={<BuyerDashboard />} />
          <Route path="/buyer/search" element={<ComponentSearch />} />
          <Route path="/buyer/results" element={<SearchResults />} />
          <Route path="/buyer/product/:id" element={<ProductDetails />} />
          <Route path="/buyer/request/new" element={<CreateRequest />} />
          <Route path="/buyer/requests" element={<MyRequests />} />
          <Route path="/buyer/notifications" element={<BuyerNotifications />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute role="seller" />}>
        <Route element={<DashboardLayout />}>
          <Route path="/seller" element={<SellerDashboard />} />
          <Route path="/seller/add" element={<AddComponent />} />
          <Route path="/seller/inventory" element={<Inventory />} />
          <Route path="/seller/requests" element={<IncomingRequests />} />
          <Route path="/seller/quote/:id" element={<SendQuote />} />
          <Route path="/seller/notifications" element={<SellerNotifications />} />
        </Route>
      </Route>
    </Routes>
  );
}
