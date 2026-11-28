# Birendra Kumar Verma - Portfolio Website

A modern, responsive personal portfolio website built with React, TypeScript, Vite, and Tailwind CSS.

## 🚀 Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern Tech Stack**: Built with React 18, TypeScript, and Vite
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Smooth Scrolling**: Seamless navigation between sections
- **Accessible**: Keyboard navigation support and semantic HTML
- **Performance Optimized**: Fast loading times with Vite's build optimization

## 📦 Technologies Used

- **React 18** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Next-generation frontend tooling
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

## 🛠️ Installation & Local Development

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Steps

1. **Navigate to project directory:**
   ```bash
   cd birendra-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   The application will be running at `http://localhost:5173`

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality

## 🌐 Deployment

### Deploy to Vercel

1. **Install Vercel CLI (optional):**
   ```bash
   npm install -g vercel
   ```

2. **Deploy using Vercel CLI:**
   ```bash
   cd birendra-portfolio
   vercel
   ```

3. **Or deploy via Vercel Dashboard:**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import your repository
   - Vercel will auto-detect Vite and configure build settings
   - Click "Deploy"

### Deploy to Netlify

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder to Netlify
   - Or connect your Git repository for automatic deployments

### Deploy to GitHub Pages

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json:**
   ```json
   "homepage": "https://yourusername.github.io/portfolio",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```

3. **Update vite.config.ts:**
   ```typescript
   export default defineConfig({
     plugins: [react()],
     base: '/portfolio/'
   })
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

## 📱 Sections

- **Hero** - Introduction and call-to-action
- **Work** - Selected projects portfolio
- **Experience** - Professional work history
- **About** - Personal philosophy and approach
- **Skills** - Technical expertise
- **Education** - Academic background and certifications
- **Contact** - Get in touch section

## 🎨 Customization

### Colors
Edit the color scheme in `tailwind.config.js`:
```javascript
colors: {
  navy: {
    950: '#07111f',
    900: '#091726',
    800: '#0b1a2d',
    700: '#10243a',
  },
  cyan: {
    400: '#67e8f9',
  }
}
```

### Content
Update personal information in the component files located in `src/components/`.

## 📄 License

This project is open source and available for personal use.

## 👤 Contact

- **Email**: bverma502@gmail.com
- **Phone**: +91 72094 56232
- **LinkedIn**: [birendra-kumar-verma-b67867a4](https://linkedin.com/in/birendra-kumar-verma-b67867a4/)
- **Location**: Deoghar, Jharkhand, India

---

Built with ❤️ by Birendra Kumar Verma
