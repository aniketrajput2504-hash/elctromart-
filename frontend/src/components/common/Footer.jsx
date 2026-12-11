import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <strong>ElectroMart</strong> · AI-Assisted Electronic &amp; Mechanical Component Marketplace
      </div>
      <div className="row-gap">
        <Link to="/explore">Browse Catalog</Link>
        <Link to="/identify">AI Component Identifier</Link>
        <Link to="/register">Become a Seller</Link>
      </div>
    </footer>
  );
}
