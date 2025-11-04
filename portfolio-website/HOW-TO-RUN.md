# How to Run Your Portfolio Website

## Method 1: Open Directly in Browser (Easiest)

1. In your file explorer or Cursor, navigate to the `portfolio-website` folder
2. Find and double-click `index.html`
3. It will open in your default web browser

## Method 2: Using Python HTTP Server

Open PowerShell or Command Prompt in the `portfolio-website` folder and run:

```bash
python -m http.server 8000
```

Then open your browser and go to: `http://localhost:8000`

## Method 3: Using Node.js

If you have Node.js installed:

```bash
npx http-server -p 8000
```

Then open: `http://localhost:8000`

## What You'll See

- **Home Page**: Hero section with introduction
- **About Page**: Your background, education, and interests
- **Projects Page**: Showcase of 4 projects
- **Skills Page**: Technical skills with progress bars
- **Contact Page**: Contact form with validation

## Try These Features

1. **Responsive Design**: Resize your browser window to see the mobile layout
2. **Hamburger Menu**: On mobile widths, you'll see a hamburger menu
3. **Contact Form**: Try submitting the form to see validation in action
4. **Navigation**: Click through all pages using the navigation menu

## Next Steps

1. Customize the content to match your information
2. Add your own images to the `images` folder
3. Update contact information in `contact.html`
4. Deploy to GitHub Pages or Vercel (see README.md for instructions)

