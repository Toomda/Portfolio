# Tom Lucksted - Personal Portfolio

A modern, minimalistic yet playful personal portfolio website built with Next.js, React, TypeScript, and Tailwind CSS.

## Features

- ✨ Modern and clean design with subtle animations
- 📱 Fully responsive layout
- 🎨 Beautiful gradient backgrounds and hover effects
- ⚡ Built with Next.js 14 App Router
- 🎯 TypeScript for type safety
- 🎭 Framer Motion for smooth animations
- 🎨 Tailwind CSS for styling
- 🔍 SEO optimized

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
portfolio/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Header.tsx         # Header with profile info
│   ├── Skills.tsx         # Skills section
│   ├── Projects.tsx       # Projects showcase
│   └── Footer.tsx         # Footer component
├── public/               # Static assets
└── tailwind.config.ts    # Tailwind configuration
```

## Customization

### Personal Information
Update the personal information in `components/Header.tsx`:
- Name
- Title
- Age
- Social media links
- Profile image

### Skills
Modify the skills array in `components/Skills.tsx` to add/remove/update skills.

### Projects
Update the projects array in `components/Projects.tsx` to showcase your projects.

### Styling
- Colors can be customized in `tailwind.config.ts`
- Global styles are in `app/globals.css`
- Component-specific styles use Tailwind classes

## Technologies Used

- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

## Deployment

The site is ready to deploy to platforms like:
- Vercel (recommended for Next.js)
- Netlify
- AWS Amplify
- Any other static hosting service

## License

© 2025 Tom Lucksted. All rights reserved.
