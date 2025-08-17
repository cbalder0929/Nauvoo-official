# Nauvoo Band Website

A modern, responsive website for the rock band Nauvoo, featuring bilingual support (English/Spanish) and a comprehensive set of features for band promotion and fan engagement.

## 🌟 Features

### Core Functionality
- **Bilingual Support**: Full English/Spanish language toggle
- **Responsive Design**: Mobile-first approach with modern CSS Grid and Flexbox
- **Smooth Animations**: CSS animations and JavaScript-powered interactions
- **Modern UI/UX**: Dark theme with orange accent colors (#ff6b35)

### Sections Included

#### 🏠 Home
- Hero section with bilingual tagline
- Featured video placeholder
- Quick links to merch, shows, and booking
- Language toggle in navigation

#### 👥 About
- Who We Are - Band members and origin story
- Our Sound - Musical style and influences
- Our Purpose - Mission and values
- Responsive card layout with hover effects

#### 🎵 Shows
- Upcoming performances with dates and locations
- Ticket purchase links
- Responsive show cards with date highlighting

#### 🛍️ Merchandise
- Product categories (Apparel, Accessories, Music)
- Filterable product grid
- Add to cart functionality
- Product images with hover effects

#### 📸 Media
- Photo gallery with black & white to color hover effect
- Video gallery with placeholder content
- Press features section
- Tabbed interface for different media types

#### 📝 Blog
- Behind-the-scenes stories
- Songwriting insights
- Cultural reflections
- Responsive blog post cards

#### 📞 Contact
- Contact form for general inquiries
- Booking form with event type dropdown
- Social media links
- Newsletter signup
- WhatsApp/SMS contact options

#### 🦶 Footer
- Quick navigation links
- Language toggle
- Social media icons
- Copyright information

## 🛠️ Technical Features

### Frontend Technologies
- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Modern styling with CSS Grid, Flexbox, and animations
- **JavaScript**: Vanilla JS with jQuery for enhanced functionality
- **Font Awesome**: Icons for UI elements
- **Google Fonts**: Inter font family for modern typography

### Interactive Features
- **Smooth Scrolling**: Navigation links smoothly scroll to sections
- **Mobile Menu**: Hamburger menu for mobile devices
- **Form Handling**: Contact and newsletter forms with validation
- **Language Toggle**: Instant language switching throughout the site
- **Photo Lightbox**: Click to enlarge photos in gallery
- **Merch Filtering**: Filter products by category
- **Media Tabs**: Switch between photos, videos, and press
- **Notifications**: Success/error messages for user actions

### Performance Optimizations
- **Lazy Loading**: Images load as needed
- **Debounced Scroll**: Optimized scroll event handling
- **CSS Animations**: Hardware-accelerated animations
- **Responsive Images**: Proper image sizing for different devices

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🎨 Design System

### Color Palette
- **Primary**: #ff6b35 (Orange)
- **Secondary**: #f7931e (Light Orange)
- **Background**: #0a0a0a (Dark Black)
- **Surface**: #111 (Dark Gray)
- **Text**: #fff (White), #ccc (Light Gray)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: 600 weight, uppercase with letter spacing
- **Body Text**: 400 weight, readable line height

### Components
- **Buttons**: Gradient backgrounds with hover effects
- **Cards**: Rounded corners with subtle borders and shadows
- **Forms**: Dark theme with orange focus states
- **Navigation**: Fixed header with backdrop blur

## 🚀 Getting Started

### Prerequisites
- Modern web browser
- Local web server (for development)

### Installation
1. Clone or download the project files
2. Open `index.html` in a web browser
3. For development, use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

### File Structure
```
Nauvoo/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Main stylesheet
├── js/
│   └── main.js         # JavaScript functionality
├── img/                # Image assets
└── README.md           # This file
```

## 📝 Customization

### Adding Content
1. **Images**: Place images in the `img/` folder
2. **Text**: Update content in `index.html` with bilingual attributes
3. **Styles**: Modify `css/style.css` for design changes
4. **Functionality**: Edit `js/main.js` for behavior changes

### Language Support
To add new text in both languages:
```html
<span data-en="English text" data-es="Spanish text">English text</span>
```

### Adding New Sections
1. Add HTML structure to `index.html`
2. Add corresponding CSS to `css/style.css`
3. Add any JavaScript functionality to `js/main.js`

## 🔧 Configuration

### Form Handling
The contact and newsletter forms currently show success messages. To connect to a backend:
1. Update form action URLs in `index.html`
2. Modify form handling in `js/main.js`
3. Add server-side validation and processing

### Social Media Links
Update social media URLs in the contact section:
```html
<a href="https://instagram.com/nauvoo" class="social-link">
    <i class="fab fa-instagram"></i>
</a>
```

### Analytics
Add Google Analytics or other tracking:
```html
<!-- Add to <head> section -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
```

## 🌐 Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## 📄 License

This project is created for Nauvoo band. All rights reserved.

## 🤝 Contributing

For band members or developers working on this project:
1. Test all functionality across different devices
2. Ensure bilingual content is accurate
3. Optimize images for web use
4. Validate HTML and CSS
5. Test form submissions

## 📞 Support

For technical support or questions about the website, contact the development team.

---

**Nauvoo** - Where Rock Meets Culture / Donde el Rock Encuentra la Cultura
