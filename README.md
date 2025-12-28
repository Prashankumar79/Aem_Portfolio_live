# Static Portfolio

This is a static HTML/CSS/JS version of the AEM portfolio, ready for free hosting on GitHub Pages.

## 🚀 Deploy to GitHub Pages

### Step 1: Create a new repository
1. Go to [github.com/new](https://github.com/new)
2. Name it `your-username.github.io` (for personal site) or any name
3. Make it **Public**
4. Click **Create repository**

### Step 2: Push this folder
```bash
cd static-portfolio
git init
git add .
git commit -m "Initial portfolio"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

### Step 3: Enable GitHub Pages
1. Go to repository **Settings**
2. Click **Pages** in the sidebar
3. Under **Source**, select `main` branch
4. Click **Save**
5. Your site will be live at: `https://your-username.github.io/your-repo/`

## 📁 Structure

```
static-portfolio/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles
├── js/
│   └── main.js         # Accordion & smooth scroll
├── images/
│   └── logo.png        # Your logo (add your own)
└── README.md           # This file
```

## ✏️ Customize

1. **Logo**: Replace `images/logo.png` with your logo
2. **Content**: Edit `index.html` with your real information
3. **Social Links**: Update the href attributes in the footer
4. **Colors**: Modify CSS variables in `styles.css`

## 🎨 Features

- ✨ Glowing subtitle animation
- 🎯 Colorful skill pills (6 rotating colors)
- 📂 Expandable experience accordion
- 🔗 Smooth anchor scrolling
- 📱 Fully responsive design
- 🌙 Dark theme
