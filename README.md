# Sunfraa Renewables

Premium, conversion-focused marketing website for a full-service solar company.

## Tech Stack

| Type | Technology |
| :--- | :--- |
| Framework | Next.js 16+ (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Fonts | Syne (Display), Inter (Body) |

## Key Features

- **Cinematic Hero**: Staggered entrance animations and solar-pulse glow effects.
- **Dynamic Projects**: Filterable portfolio with smooth AnimatePresence transitions.
- **Premium Design**: Custom Charcoal/Amber palette with glassmorphism and modern typography.
- **Responsive Layout**: Mobile-first design with animated drawer navigation.
- **Performance**: Optimized images and scroll-driven revelations.

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Set Environment Variables**:
   Copy `.env.example` to `.env.local` and fill in the values.

3. **Run Dev Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   ```

## Folder Structure

- `/app`: Route pages and global config.
- `/components/ui`: Reusable design system atoms.
- `/components/layout`: Global shell components (Navbar, Footer).
- `/components/sections`: Page-level content sections.
- `/components/animations`: Framer Motion wrappers and effects.
- `/lib`: Utilities and project constants.
- `/hooks`: Custom React hooks.
- `/public`: Assets and fonts.
