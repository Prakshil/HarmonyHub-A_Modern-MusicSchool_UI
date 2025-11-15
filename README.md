# 🎵 Music Academy - Next.js Application

A modern, responsive music academy website built with Next.js 15, TypeScript, and Tailwind CSS. Features stunning animations powered by Aceternity UI and Framer Motion.

## ✨ Features

- **Modern UI/UX**: Built with Aceternity UI components for stunning visual effects
- **Responsive Design**: Fully responsive across all devices
- **Interactive Animations**: Smooth animations using Framer Motion
- **Course Management**: Display and manage music courses
- **Instructor Profiles**: Showcase experienced music instructors
- **Testimonials**: Student reviews with animated cards
- **Contact Form**: Get in touch functionality
- **Dark Theme**: Beautiful dark mode design
- **Type-Safe**: Built with TypeScript for better code quality

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Aceternity UI](https://ui.aceternity.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: Geist Sans & Geist Mono

## 📁 Project Structure

```
practiceui/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── contact/           # Contact page
│   │   ├── courses/           # Courses page
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Home page
│   ├── components/            # React components
│   │   ├── ui/               # Aceternity UI components
│   │   ├── FeaturedCourses.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Instructors.tsx
│   │   ├── Navbar.tsx
│   │   ├── TestimonialCards.tsx
│   │   ├── UpcomingWebinars.tsx
│   │   └── WhyChooseUs.tsx
│   ├── data/                  # Static data
│   │   └── music_courses.json
│   └── lib/                   # Utilities
│       └── utils.ts
├── public/                    # Static assets
│   ├── courses/              # Course images
│   └── ...
└── package.json
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd practiceui
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Key Components

### HeroSection
Landing page hero with animated spotlight effect and call-to-action buttons.

### FeaturedCourses
Displays featured music courses with animated cards using Aceternity UI's CardHoverEffect.

### WhyChooseUs
Highlights key features of the academy with sticky scroll reveal animation.

### Instructors
Showcases music instructors with animated card effects.

### TestimonialCards
Student testimonials displayed using InfiniteMovingCards animation.

### UpcomingWebinars
Lists upcoming webinars and events.

### Navbar
Responsive navigation with floating effect.

### Footer
Multi-column footer with links and information.

## 🎯 Pages

- **Home (`/`)**: Landing page with hero, features, courses, and testimonials
- **Courses (`/courses`)**: Complete catalog of available courses
- **Contact (`/contact`)**: Contact form and information

## 🎨 Customization

### Tailwind Configuration
Customize colors, fonts, and animations in `tailwind.config.ts`.

### Course Data
Edit course information in `src/data/music_courses.json`.

### Theme
Modify global styles in `src/app/globals.css`.

## 📝 Environment Variables

Create a `.env.local` file for environment-specific variables:

```env
# Add your environment variables here
NEXT_PUBLIC_API_URL=your_api_url
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy with one click

### Other Platforms

Build the application:
```bash
npm run build
```

The output will be in the `.next` folder, ready for deployment.

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, email [your-email@example.com] or open an issue in the repository.

## 🙏 Acknowledgments

- [Aceternity UI](https://ui.aceternity.com/) for beautiful components
- [Next.js](https://nextjs.org/) team for the amazing framework
- [Vercel](https://vercel.com/) for hosting platform

---

Built with ❤️ using Next.js and TypeScript