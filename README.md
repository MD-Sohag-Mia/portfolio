# Mehedi Hasan Rabbi - Portfolio

A modern, responsive portfolio website showcasing my journey as a competitive programmer and software developer.

![Portfolio Preview](https://img.shields.io/badge/Status-Live-success?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/mehedi-hasan-rabbi/portfolio.git
   cd portfolio
   ```

2. **Open in browser**
   - Simply open `index.html` in your web browser
   - No build process or dependencies required!

3. **Or use a local server** (optional)
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Using Node.js http-server
   npx http-server
   ```

## 📝 Customization Guide

### 🖼️ Updating Profile Photo

To change your profile photo:

1. Replace `images/profile.jpg` with your photo
2. **Recommended size:** 500x500px
3. **Format:** JPG or PNG
4. Keep the filename the same, or update the `src` attribute in `index.html`

**Location in code:**
- Hero section: Line ~50 in `index.html`
- About section: Line ~100 in `index.html`

```html
<!-- Look for this comment in index.html -->
<!-- TO REPLACE: Update the src path to your profile photo -->
```

### 📄 Updating Resume

1. Replace `assets/resume.pdf` with your latest resume
2. Keep the filename as `resume.pdf`
3. Ensure file size is reasonable (under 2MB recommended)

### 🎨 Changing Colors

Edit CSS variables in `css/style.css`:

```css
:root {
    --primary-color: #0a0a0a;        /* Background */
    --secondary-color: #0066ff;      /* Blue accent */
    --accent-color: #dc2626;         /* Red accent */
    --text-primary: #ffffff;         /* Main text */
    --text-secondary: #94a3b8;       /* Secondary text */
}
```

### ✏️ Updating Content

All content can be edited directly in `index.html`:

- **Personal Information:** Lines 50-150
- **About Section:** Lines 150-250
- **Competitive Programming:** Lines 250-450
- **Projects:** Lines 450-650
- **Skills:** Lines 650-850
- **Contact:** Lines 850-950

### 🔗 Updating Links

Update your social media and competitive programming profile links:

```html
<!-- Find and update these links in index.html -->
<a href="https://codeforces.com/profile/YOUR_HANDLE">Codeforces</a>
<a href="https://www.codechef.com/users/YOUR_HANDLE">CodeChef</a>
<a href="https://leetcode.com/YOUR_HANDLE">LeetCode</a>
<a href="https://github.com/YOUR_USERNAME">GitHub</a>
<a href="https://linkedin.com/in/YOUR_PROFILE">LinkedIn</a>
```

### 🎯 Updating Stats and Numbers

Update the counter values in the About section:

```html
<div class="stat-number" data-target="1000">0</div>  <!-- Problems Solved -->
<div class="stat-number" data-target="3">0</div>     <!-- Years Experience -->
<div class="stat-number" data-target="5">0</div>     <!-- Projects -->
<div class="stat-number" data-target="10">0</div>    <!-- Contest Wins -->
```

## 🛠️ Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Grid & Flexbox
- **Vanilla JavaScript** - No frameworks, pure JS
- **Font Awesome** - Icons
- **Google Fonts** - Poppins & Inter

## 📦 Project Structure

```
portfolio/
├── index.html              # Main HTML file
├── css/
│   └── style.css          # All styles and animations
├── js/
│   └── script.js          # All JavaScript functionality
├── images/
│   ├── profile.jpg        # Profile photo (REPLACE THIS)
│   └── projects/          # Project screenshots
│       ├── enrollment-system.jpg
│       ├── tech-pulse.jpg
│       └── recipe-system.jpg
├── assets/
│   └── resume.pdf         # Resume PDF (REPLACE THIS)
└── README.md              # This file
```

## ✨ Features

### 🎨 Design Features
- ✅ Modern black/blue/red color scheme
- ✅ Glass morphism effects
- ✅ Smooth animations and transitions
- ✅ Gradient backgrounds
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Custom scrollbar

### 🎯 Functional Features
- ✅ Smooth scroll navigation
- ✅ Mobile hamburger menu
- ✅ Animated counters
- ✅ Skill progress bars
- ✅ Scroll animations with Intersection Observer
- ✅ Back to top button
- ✅ Contact form with mailto functionality
- ✅ Lazy loading images
- ✅ Active navigation highlighting

### ♿ Accessibility Features
- ✅ Semantic HTML5 elements
- ✅ ARIA labels for screen readers
- ✅ Keyboard navigation support
- ✅ Skip to content link
- ✅ High contrast text
- ✅ Focus indicators

### ⚡ Performance Features
- ✅ Optimized animations with transform/opacity
- ✅ Debounced scroll events
- ✅ Passive event listeners
- ✅ Lazy loading images
- ✅ No external dependencies (except CDNs)

## 🌐 Deployment

### GitHub Pages

1. Push your code to GitHub
2. Go to **Settings** → **Pages**
3. Select **main** branch as source
4. Your site will be live at: `https://yourusername.github.io/portfolio`

### Netlify

1. Connect your GitHub repository to Netlify
2. Set build command: (leave empty)
3. Set publish directory: `/`
4. Deploy!

### Vercel

1. Import your GitHub repository
2. Framework Preset: Other
3. Root Directory: `./`
4. Deploy!

## 📱 Responsive Breakpoints

- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px
- **Large Desktop:** > 1440px

## 🎨 Color Palette

| Color | Hex Code | Usage |
|-------|----------|-------|
| Black | `#0a0a0a` | Primary background |
| Dark Gray | `#1a1a1a` | Secondary background |
| Blue | `#0066ff` | Primary accent |
| Dark Blue | `#1e3a8a` | Secondary accent |
| Light Blue | `#60a5fa` | Highlights |
| Red | `#dc2626` | Accent color |
| Light Red | `#ef4444` | Accent highlights |
| White | `#ffffff` | Primary text |
| Gray | `#94a3b8` | Secondary text |

## 🧪 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Opera (latest)

## 📋 Checklist Before Deployment

- [ ] Replace profile photo (`images/profile.jpg`)
- [ ] Add resume PDF (`assets/resume.pdf`)
- [ ] Update all personal information
- [ ] Update all social media links
- [ ] Update competitive programming handles
- [ ] Add project screenshots
- [ ] Update project descriptions
- [ ] Test all links
- [ ] Test on mobile devices
- [ ] Test in different browsers
- [ ] Optimize images (compress if needed)
- [ ] Update meta tags and descriptions
- [ ] Check spelling and grammar
- [ ] Test contact form

## 🤝 Contributing

This is a personal portfolio, but feel free to:
- Fork and create your own version
- Report bugs or issues
- Suggest improvements
- Use as inspiration for your own portfolio

## 📄 License

Free to use for personal portfolios. Attribution appreciated but not required.

## 👤 Contact

**Mehedi Hasan Rabbi**

- 📧 Email: [mehedihasanrabbi.pstu@gmail.com](mailto:mehedihasanrabbi.pstu@gmail.com)
- 💼 LinkedIn: [ultr4-instinct](https://www.linkedin.com/in/ultr4-instinct/)
- 🐙 GitHub: [mehedi-hasan-rabbi](https://github.com/mehedi-hasan-rabbi)
- 💻 Codeforces: [ultr4_instinct](https://codeforces.com/profile/ultr4_instinct)
- 🍳 CodeChef: [ultr4_instinct](https://www.codechef.com/users/ultr4_instinct)
- 🧑‍💻 LeetCode: [ultr4_instinct](https://leetcode.com/ultr4_instinct)

## 🙏 Acknowledgments

- Font Awesome for icons
- Google Fonts for typography
- Inspiration from modern portfolio designs

---

<div align="center">

**Made with ❤️ by Mehedi Hasan Rabbi**

⭐ Star this repo if you find it helpful!

</div>