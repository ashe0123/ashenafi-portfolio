# My Portfolio - Next.js

A modern, responsive portfolio built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- ⚡ Built with Next.js 14 (App Router)
- 🎨 Styled with Tailwind CSS
- 📱 Fully responsive design
- 🚀 Optimized performance
- 🎯 TypeScript for type safety
- 🎭 Smooth animations and transitions
- 📦 Component-based architecture

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Update Your Information

1. **Personal Info**: Edit components to replace "Your Name" with your actual name
2. **About Section**: Update `components/About.tsx` with your bio
3. **Projects**: Edit the projects array in `components/Projects.tsx`
4. **Skills**: Update skill categories in `components/Skills.tsx`
5. **Contact**: Add your email and social links in `components/Contact.tsx`

### Change Colors

Edit `tailwind.config.ts` to customize the color scheme:
```typescript
theme: {
  extend: {
    colors: {
      primary: "#6366f1",
      secondary: "#8b5cf6",
    },
  },
}
```

## Project Structure

```
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Navbar.tsx       # Navigation bar
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section
│   ├── Projects.tsx     # Projects showcase
│   ├── Skills.tsx       # Skills section
│   ├── Contact.tsx      # Contact section
│   └── Footer.tsx       # Footer
└── public/              # Static assets

```

## Build for Production

```bash
npm run build
npm start
```

## Deploy

### Vercel (Recommended)
1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms
- Netlify
- AWS Amplify
- Railway
- Render

## Next Steps

- Add project images to `/public` folder
- Implement a contact form with API routes
- Add blog functionality
- Integrate with a CMS (Contentful, Sanity, etc.)
- Add dark mode toggle
- Implement analytics

## License

Feel free to use this template for your own portfolio!
