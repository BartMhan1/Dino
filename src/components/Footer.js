export function renderFooter() {
    const footer = document.createElement('footer');
    footer.className = 'footer';
    footer.innerHTML = `
    <div class="container footer-content">
      <div class="footer-brand">
        <h3>DINO</h3>
        <p>Modern clothing for the contemporary era.</p>
      </div>
      <div class="footer-links">
        <h4>Navigation</h4>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/shop/">Shop</a></li>
          <li><a href="/about/">About</a></li>
          <li><a href="/contact/">Contact</a></li>
        </ul>
      </div>
      <div class="footer-social">
        <h4>Follow Us</h4>
        <div class="social-icons">
          <a href="#">IG</a>
          <a href="#">FB</a>
          <a href="#">TW</a>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; 2024 Dino Clothing. All rights reserved.</p>
    </div>
  `;
    document.body.appendChild(footer);
}
