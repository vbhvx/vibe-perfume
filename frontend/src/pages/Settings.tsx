import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Layers, LifeBuoy, ShoppingBag, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useCompare } from '../context/CompareContext';
import './Settings.css';

/**
 * The shop has no accounts: the bag, wishlist and comparison live in this browser.
 * Settings shows what is saved here, lets shoppers clear it, and points to order help.
 */
export const Settings: React.FC = () => {
  const { totalCount, clearCart, couponCode } = useCart();
  const { wishlistCount } = useWishlist();
  const { compareCount, clearCompare } = useCompare();

  const confirmThen = (message: string, action: () => void) => () => {
    if (window.confirm(message)) action();
  };

  return (
    <div className="settings-page">
      <div className="container">
        <div className="settings-header">
          <span className="section-eyebrow">Your browser</span>
          <h1>Settings</h1>
          <p>Vibe Perfume does not need an account. Your bag, wishlist and comparison are saved in this browser only.</p>
        </div>

        <section className="settings-card" aria-labelledby="saved-h">
          <h2 id="saved-h">Saved in this browser</h2>
          <ul className="settings-rows">
            <li>
              <span className="settings-row__name"><ShoppingBag size={18} aria-hidden="true" />Shopping bag</span>
              <span className="settings-row__value">{totalCount} {totalCount === 1 ? 'item' : 'items'}{couponCode ? `, code ${couponCode}` : ''}</span>
              <button type="button" className="btn-outline" disabled={totalCount === 0 && !couponCode}
                onClick={confirmThen('Empty your bag and remove its discount code?', clearCart)}>Empty the bag</button>
            </li>
            <li>
              <span className="settings-row__name"><Heart size={18} aria-hidden="true" />Wishlist</span>
              <span className="settings-row__value">{wishlistCount} {wishlistCount === 1 ? 'fragrance' : 'fragrances'}</span>
              <Link to="/wishlist" className="btn-outline">Open the wishlist</Link>
            </li>
            <li>
              <span className="settings-row__name"><Layers size={18} aria-hidden="true" />Comparison</span>
              <span className="settings-row__value">{compareCount} {compareCount === 1 ? 'fragrance' : 'fragrances'}</span>
              <button type="button" className="btn-outline" disabled={compareCount === 0}
                onClick={confirmThen('Clear the fragrances you are comparing?', clearCompare)}>Clear the comparison</button>
            </li>
          </ul>
        </section>

        <section className="settings-links" aria-label="Orders and help">
          <Link to="/track-order" className="settings-link"><Truck size={20} aria-hidden="true" /><strong>Track an order</strong><span>Follow a parcel with its order number.</span></Link>
          <a href="/docs" className="settings-link"><LifeBuoy size={20} aria-hidden="true" /><strong>Help and returns</strong><span>Delivery, the 2 ml tester and 30-day returns.</span></a>
          <a href="/contact" className="settings-link"><LifeBuoy size={20} aria-hidden="true" /><strong>Contact the shop</strong><span>Ask about a fragrance, an order or a return.</span></a>
        </section>
      </div>
    </div>
  );
};

export default Settings;
