# My Article App

A modern, responsive web application for browsing and searching spaceflight news articles. Built with React, TypeScript, and Material UI, focusing on performance and user experience.

live version: https://tangerine-moxie-b883f4.netlify.app/

## Features

- **Browse Articles**: View a curated list of the latest retrieved from the [Spaceflight News API](https://api.spaceflightnewsapi.net/v4/docs/).
- **Smart Search**: Filter articles effectively with real-time keyword highlighting in titles and descriptions.
- **Detailed View**: improved readability for individual articles.
- **Pagination**: Navigate through large datasets seamlessly.
- **Optimized Performance**:
  - **Skeleton Loading**: Smooth loading states for images using custom skeleton loaders.
  - **State Management**: Efficient global state handling with Zustand.
- **Responsive Design**: precise layout adaptation for various screen sizes using Material UI and SCSS.

## Tech Stack

- **Framework**: [React 19](https://react.dev/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Material UI (v7)](https://mui.com/) & [Sass (SCSS)](https://sass-lang.com/)
- **Routing**: [React Router Dom (v7)](https://reactrouter.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Linting**: ESLint

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ykrapivka/articles.git
   cd articles
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

## Running the Project

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## Build for Production

To create a production-ready build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 📂 Project Structure

```
src/
├── components/     # Reusable UI components (ArticleCard, Highlighter, ImageLoader, etc.)
├── helpers/        # Utility functions (date formatting, text processing)
├── hooks/          # Custom React hooks (useArticles)
├── pages/          # Page components (HomePage, ArticlePage)
├── store/          # Zustand store for state management
├── theme/          # MUI theme customization
├── types/          # TypeScript type definitions
├── App.tsx         # Main application component
└── main.tsx        # Entry point
```

