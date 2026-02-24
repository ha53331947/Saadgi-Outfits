# Setup Instructions for Saadgi Outfits Website

## 🚀 Quick Start

1. **Open the Website**
   - Simply open `index.html` in any modern web browser
   - No installation or build process required

2. **Test the Features**
   - Browse products
   - Add items to cart
   - Test the checkout flow
   - Use test credit card for payment testing

## 💳 Stripe Payment Configuration

### Important: Update Your Stripe Key

The website uses **Stripe** for payment processing. To use your own Stripe account:

1. **Get Your Stripe Key**
   - Sign up at [stripe.com](https://stripe.com)
   - Go to Dashboard → Developers → API Keys
   - Copy your **Publishable Key** (starts with `pk_test_` for test mode)

2. **Update checkout.html**
   - Open `checkout.html`
   - Find line ~327 (search for "const stripe = Stripe")
   - Replace the key with your own:
   ```javascript
   const stripe = Stripe('pk_test_YOUR_KEY_HERE');
   ```

### Test Card Numbers (Stripe Test Mode)

When testing payments, use these card numbers:

| Card Type | Number | CVC | Expiry | Result |
|-----------|--------|-----|--------|--------|
| Visa (Success) | 4242 4242 4242 4242 | Any 3 digits | Any future date | ✅ Success |
| Visa (Declined) | 4000 0000 0000 0002 | Any 3 digits | Any future date | ❌ Declined |
| Mastercard (Success) | 5555 5555 5555 4444 | Any 3 digits | Any future date | ✅ Success |

**Note**: Any email, name, and valid future date works for testing.

## 🛒 Testing the Shopping Experience

### 1. Browse Products
- Visit `index.html` or `products.html`
- Use filters to find products by category, price, etc.

### 2. Add to Cart
- Click on any product
- Select size (if applicable)
- Choose quantity
- Click "Add to Cart"

### 3. View Cart
- Click the cart icon in navigation
- Update quantities or remove items
- Try promo codes:
  - `SAADGI10` - 10% discount
  - `WELCOME20` - 20% discount
  - `FIRST15` - 15% discount

### 4. Checkout
- Click "Proceed to Checkout"
- Fill in customer details
- Select payment method
- For card payment:
  - Use test card: 4242 4242 4242 4242
  - Any CVC and future expiry date
- Complete order

### 5. View Confirmation
- After successful checkout
- View order details
- Print receipt

## 📦 Deployment Options

### Option 1: Static Hosting (Recommended)

Deploy to any static hosting service:

1. **Netlify** (Free)
   - Drag & drop the entire project folder
   - Or connect to Git repository
   - Auto-deploy on changes

2. **Vercel** (Free)
   - Import from Git
   - Instant deployment
   - Custom domain support

3. **GitHub Pages** (Free)
   - Push to GitHub repository
   - Enable GitHub Pages in settings
   - Access via `username.github.io/repo-name`

4. **Firebase Hosting** (Free tier available)
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init hosting
   firebase deploy
   ```

### Option 2: Traditional Web Hosting

Upload files via FTP to any web hosting service:
- cPanel hosting
- Shared hosting
- VPS hosting

**Upload Structure:**
```
public_html/
├── index.html
├── products.html
├── product-detail.html
├── cart.html
├── checkout.html
├── confirmation.html
├── css/
├── js/
└── images/
```

## 🔧 Customization

### Update Logo
- Replace `images/logo.png` with your logo
- Recommended size: 200x200px or larger
- Format: PNG with transparency

### Change Colors
Edit `css/style.css` and update CSS variables:
```css
:root {
    --primary-gold: #C9A571;
    --dark-gold: #B8935F;
    --light-gold: #E5D4B8;
    /* Update these colors */
}
```

### Update Products
Edit `js/main.js` and modify the `products` array:
```javascript
const products = [
    {
        id: 1,
        name: 'Your Product Name',
        category: 'kurta',
        price: 4500,
        // ... more details
    }
];
```

### Update Contact Information
Replace contact details in all HTML files:
- Phone: `+92 300 1234567`
- Email: `info@saadgioutfits.pk`
- Address: Update in footer sections

## 🔐 Security Considerations

### Before Going Live:

1. **SSL Certificate**
   - Enable HTTPS on your domain
   - Most hosting providers offer free SSL (Let's Encrypt)
   - Required for payment processing

2. **Stripe Keys**
   - Use **Test Keys** for development
   - Use **Live Keys** only in production
   - Never commit keys to public repositories

3. **Backend Integration** (Recommended for Production)
   - Move payment processing to server-side
   - Implement proper order management
   - Add database for products and orders
   - Secure customer data

## 📱 Mobile Testing

Test on multiple devices:
- iOS Safari
- Android Chrome
- Different screen sizes
- Tablet view

## 🐛 Troubleshooting

### Cart Not Working
- Check browser console for errors
- Ensure localStorage is enabled
- Clear browser cache

### Payment Fails
- Verify Stripe key is correct
- Use valid test card numbers
- Check browser console for errors
- Ensure internet connection

### Images Not Loading
- Check image paths are correct
- Verify images folder exists
- Check browser console for 404 errors

### Styling Issues
- Clear browser cache
- Check CDN links are accessible
- Verify CSS file path

## 📊 Analytics Setup (Optional)

### Add Google Analytics
Insert before `</head>` in all HTML files:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

## 🎯 SEO Optimization

### Update Meta Tags
In each HTML file's `<head>`:
```html
<meta name="description" content="Your description">
<meta name="keywords" content="your, keywords, here">
<meta property="og:title" content="Page Title">
<meta property="og:description" content="Description">
<meta property="og:image" content="https://yoursite.com/image.jpg">
```

## 🆘 Need Help?

### Resources
- [Bootstrap Documentation](https://getbootstrap.com/docs/5.3/)
- [Stripe Documentation](https://stripe.com/docs)
- [JavaScript MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

### Common Issues
Check the browser console (F12) for error messages and debugging information.

---

**Happy Selling! 🎉**

For more details, see [README.md](README.md)
