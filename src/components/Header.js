export function renderHeader() {
    const header = document.createElement('header');
    header.className = 'header';
    header.innerHTML = `
    <nav class="container nav">
      <div class="nav-logo">
        <a href="/">DINO</a>
      </div>
      <ul class="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/shop/">Shop</a></li>
        <li><a href="/about/">About</a></li>
        <li><a href="/contact/">Contact</a></li>
      </ul>
      <div class="nav-actions">
        <button class="cart-btn" id="cart-btn">
          CART (0)
        </button>
      </div>
    </nav>
  `;
    document.body.prepend(header);
}
