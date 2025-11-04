# Personal Portfolio Website

A modern, responsive personal portfolio website built with HTML5, CSS3, and JavaScript. Features include a mobile-friendly navigation menu, interactive contact form, and smooth animations.

## 🌟 Features

- **Fully Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI/UX** - Clean, professional design with smooth animations
- **Interactive Navigation** - Hamburger menu for mobile devices
- **Contact Form** - Form validation with real-time error checking
- **Accessible** - Keyboard navigation support and proper ARIA labels
- **Cross-Browser Compatible** - Works on all modern browsers

## 📁 Project Structure

```
portfolio-website/
├── index.html          # Home page
├── about.html          # About me page
├── projects.html       # Projects showcase
├── skills.html         # Technical skills
├── contact.html        # Contact form
├── styles.css          # Main stylesheet
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## 🚀 Getting Started

### Viewing Locally

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! No build process or dependencies required.

Or use a local server (recommended):

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (if you have http-server installed)
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## 🎨 Customization

### Updating Content

1. **Personal Information**: Edit the text in each HTML file
2. **Contact Details**: Update contact information in `contact.html`
3. **Skills**: Modify skill items in `skills.html`
4. **Projects**: Add your own projects to `projects.html`

### Styling

- All styles are in `styles.css`
- CSS variables are defined at the top for easy color customization
- Main colors:
  - Primary: `#667eea`
  - Secondary: `#764ba2`
  - Accent: `#f093fb`

### Adding Images

Create an `images` folder and add your images:

```bash
mkdir images
```

Then reference them in your HTML:

```html
<img src="images/your-image.jpg" alt="Description">
```

## 📱 Responsive Breakpoints

- Desktop: 1024px and above
- Tablet: 768px - 1024px
- Mobile: Below 768px
- Small Mobile: Below 480px

## 🌐 Deployment

### Part 1: Deploying to GitHub Pages

#### Step 1: Create a GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in (or create an account)
2. Click the "+" icon in the top right and select "New repository"
3. Name your repository (e.g., `portfolio-website`)
4. **Do not** initialize with a README (we already have one)
5. Click "Create repository"

#### Step 2: Upload Your Files

**Option A: Using GitHub Desktop**

1. Download [GitHub Desktop](https://desktop.github.com/)
2. Install and sign in
3. Click "File" → "Add local repository"
4. Select your `portfolio-website` folder
5. Add a commit message (e.g., "Initial commit")
6. Click "Commit to main"
7. Click "Publish repository" or "Push origin"

**Option B: Using Git Commands**

```bash
# Navigate to your project folder
cd portfolio-website

# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit"

# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git

# Push to GitHub
git push -u origin main
```

Replace `YOUR_USERNAME` with your actual GitHub username.

#### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on "Settings" (top navigation bar)
3. Scroll down to "Pages" in the left sidebar
4. Under "Source", select "Deploy from a branch"
5. Choose "main" branch and "/" (root) folder
6. Click "Save"
7. Your site will be live at: `https://YOUR_USERNAME.github.io/portfolio-website/`

**Note**: It may take a few minutes for the site to be available.

### Part 2: Deploying to Vercel

#### Step 1: Sign Up on Vercel

1. Go to [Vercel.com](https://vercel.com)
2. Click "Sign Up" and sign in with your GitHub account
3. Authorize Vercel to access your GitHub account

#### Step 2: Import Your Project

1. Click "Add New Project"
2. Select your `portfolio-website` repository from the list
3. Click "Import"

#### Step 3: Configure Deployment

1. Vercel will auto-detect your project type (static HTML)
2. Leave all settings as default
3. Root directory: "/" (root)
4. Framework Preset: "Other"
5. Click "Deploy"

#### Step 4: Your Site is Live

1. Wait for deployment to complete (usually less than a minute)
2. You'll see a success message with your live URL
3. Your site will be accessible at: `https://portfolio-website-YOUR_USERNAME.vercel.app`

**Custom Domain (Optional)**

1. In your project dashboard, go to "Settings"
2. Click "Domains"
3. Add your custom domain (if you have one)

## ✅ Testing

Before deploying, make sure to test:

- [ ] All pages load correctly
- [ ] Navigation works on mobile (hamburger menu)
- [ ] Contact form validation works
- [ ] Images have alt text
- [ ] Links are not broken
- [ ] Site is responsive on different screen sizes

## 🐛 Troubleshooting

### GitHub Pages Issues

- **404 Error**: Make sure your repository is public and GitHub Pages is enabled
- **Site not updating**: Clear browser cache or wait a few minutes
- **Wrong branch**: Ensure you're deploying from the correct branch (usually `main`)

### Vercel Issues

- **Build error**: Check that all paths are correct
- **Not deploying**: Make sure all files are pushed to GitHub first
- **Custom domain**: DNS records may take up to 48 hours to propagate

## 📝 License

This project is open source and available under the MIT License. Feel free to use it for your own portfolio!

## 👤 Author

Replace this with your own information:
- Name: Your Name
- Email: your.email@example.com
- LinkedIn: [Your LinkedIn](https://linkedin.com/in/yourprofile)
- GitHub: [Your GitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- Design inspiration from various modern portfolio websites
- Built with vanilla JavaScript, no frameworks required
- Icons from Emoji Unicode

---

**Made with ❤️ for developers and creators**

