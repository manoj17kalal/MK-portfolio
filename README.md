# Manoj Kalal - Data Engineer Portfolio

A modern, responsive single-page portfolio website showcasing data engineering expertise, built with HTML, Tailwind CSS, and vanilla JavaScript.

## 🚀 Live Demo

[View Live Portfolio](https://your-username.github.io/portfolio) *(Replace with your actual GitHub Pages URL)*

## ✨ Features

- **Responsive Design**: Optimized for all devices from 360px mobile to large desktop
- **Dark/Light Mode**: Toggle with localStorage persistence
- **Smooth Animations**: Subtle entrance animations on scroll
- **Interactive Navigation**: Sticky header with smooth scrolling
- **Project Filtering**: Filter projects by technology categories
- **SEO Optimized**: Meta tags, Open Graph, JSON-LD schema
- **Accessibility**: ARIA labels, keyboard navigation, skip links
- **Performance**: Lazy loading, optimized assets, minimal dependencies

## 🛠️ Tech Stack

- **HTML5**: Semantic markup with accessibility features
- **CSS3**: Custom animations and responsive design
- **Tailwind CSS**: Utility-first CSS framework
- **Vanilla JavaScript**: No frameworks, pure ES6+
- **SVG**: Scalable vector graphics for icons and images

## 📁 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── script.js           # JavaScript functionality
├── styles.css          # Custom CSS styles
├── README.md           # Project documentation
└── assets/
    ├── favicon.svg     # Website favicon
    ├── profile.svg     # Profile image
    └── Manoj_Kalal_Resume.pdf  # Resume download
```

## 🚀 Quick Start

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/portfolio.git
   cd portfolio
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - Or use a local server for better development experience:
   
   **Using Python:**
   ```bash
   python -m http.server 8000
   ```
   
   **Using Node.js (http-server):**
   ```bash
   npx http-server
   ```
   
   **Using PHP:**
   ```bash
   php -S localhost:8000
   ```

3. **View the site**
   - Open `http://localhost:8000` in your browser

## 🌐 Deployment

### GitHub Pages (Recommended)

1. **Create a GitHub repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/portfolio.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository settings
   - Scroll to "Pages" section
   - Select "Deploy from a branch"
   - Choose "main" branch and "/ (root)" folder
   - Click "Save"

3. **Access your site**
   - Your site will be available at: `https://your-username.github.io/portfolio`
   - It may take a few minutes to deploy

### Alternative Deployment Options

#### Netlify
1. Drag and drop the project folder to [Netlify Drop](https://app.netlify.com/drop)
2. Or connect your GitHub repository for automatic deployments

#### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts

#### Traditional Web Hosting
1. Upload all files to your web server's public directory
2. Ensure `index.html` is in the root directory

## 🎨 Customization

### Personal Information

Update the following sections in `index.html`:

1. **Meta Tags** (lines 4-25)
   ```html
   <title>Your Name - Data Engineer Portfolio</title>
   <meta name="description" content="Your description">
   ```

2. **JSON-LD Schema** (lines 80-100)
   ```javascript
   "name": "Your Name",
   "jobTitle": "Your Title",
   "email": "your.email@example.com"
   ```

3. **Hero Section** (lines 170-190)
   ```html
   <h1>Hi, I'm <span class="text-yellow-300">Your Name</span></h1>
   ```

### Colors and Styling

1. **CSS Variables** in `styles.css` (lines 4-20)
   ```css
   :root {
     --primary-color: #3B82F6;  /* Change primary color */
     --secondary-color: #F59E0B; /* Change accent color */
   }
   ```

2. **Tailwind Configuration** in `index.html` (lines 35-50)
   ```javascript
   tailwind.config = {
     theme: {
       extend: {
         colors: {
           primary: '#your-color'
         }
       }
     }
   }
   ```

### Content Updates

1. **Replace Profile Image**
   - Add your image to `assets/` folder
   - Update the `src` attribute in the hero section

2. **Update Resume**
   - Replace `assets/Manoj_Kalal_Resume.pdf` with your resume
   - Keep the same filename or update all references

3. **Modify Projects**
   - Update project cards in the Projects section
   - Add/remove project filter categories

4. **Update Experience**
   - Modify the Experience timeline section
   - Add/remove positions as needed

## 🔧 Development

### Code Structure

- **HTML**: Semantic structure with accessibility features
- **CSS**: Mobile-first responsive design with custom animations
- **JavaScript**: Modular ES6 classes for different functionalities

### Key JavaScript Modules

- `ThemeManager`: Handles dark/light mode switching
- `NavigationManager`: Manages navigation and mobile menu
- `AnimationManager`: Controls scroll-triggered animations
- `ProjectFilterManager`: Handles project filtering
- `PerformanceManager`: Optimizes loading and scrolling

### Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## 📱 Responsive Breakpoints

- **Mobile**: 360px - 640px
- **Tablet**: 641px - 1024px
- **Desktop**: 1025px - 1440px
- **Large Desktop**: 1441px+

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Skip-to-content link
- High contrast mode support
- Reduced motion support
- Screen reader friendly

## 🚀 Performance Optimizations

- Lazy loading for images
- Minimal external dependencies
- Optimized animations
- Compressed assets
- Efficient JavaScript execution
- CSS and JS minification ready

## 📊 SEO Features

- Semantic HTML structure
- Meta tags optimization
- Open Graph tags
- Twitter Card tags
- JSON-LD structured data
- Sitemap ready
- Fast loading times

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio. If you find any bugs or have suggestions for improvements, please open an issue or submit a pull request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

- **Email**: manoj8kalal@gmail.com
- **LinkedIn**: [linkedin.com/in/manoj-30088b214](https://www.linkedin.com/in/manoj-30088b214/)
- **Phone**: +1 605 202-0654

---

**Built with ❤️ by Manoj Kalal**

*Last updated: January 2024*