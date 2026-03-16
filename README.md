# Split Button

Experimental project for interaction design inspired by Nitish Khagwal.

## Stack

- **Next.js 15** – React framework
- **React 19** – UI library
- **Motion** – Animation library (motion.dev)
- **BaseUI** – Unstyled React components
- **Tailwind CSS** – Styling

## Design

Built from Figma design with 1:1 fidelity:

- **Default state**: Single pill showing "Scores"
- **Active state**: Expanded with chevron-left + MLB, NHL, NBA, NFL pills
- **Animation**: Smooth expand/collapse with staggered pill reveal

### Design Tokens (from Figma)

- Pill background: `#f8f8f8`
- Text color: `#444`
- Font: Geist Medium, 16px, 0.032px letter-spacing
- Border radius: 32px (pill)
- Padding: 16px horizontal, 8px vertical
- Gap between pills: 12px
- Pill width (sports): 85px

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
