import './style.css'
import { renderHeader } from './components/Header.js'
import { renderFooter } from './components/Footer.js'

// Inject shared components
renderHeader();
renderFooter();

// Initialize page-specific logic
const path = window.location.pathname;
console.log('Current path:', path);

// Example: Cart button listener
document.getElementById('cart-btn')?.addEventListener('click', () => {
  alert('Cart feature coming soon!');
});
