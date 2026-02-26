# EZ Tree View

A clean, responsive React tree view component built with TypeScript and Tailwind CSS. This Vite-powered project demonstrates a recursive tree structure with dynamic node operations, suitable for inclusion in a frontend developer portfolio.

## Tech Stack

- **Framework:** React
- **Language:** TypeScript
- **Bundler:** Vite
- **Styling:** Tailwind CSS
- **Drag & Drop:** (none) built-in logic

## Features

- Recursive tree component architecture
- Add and delete nodes at any level
- Fully responsive and mobile-optimized layout
- No external UI libraries; minimal dependencies
- Clear separation of `TreeView` and `TreeNode` components
- Strong TypeScript typing throughout
- Production-ready structure with Vite configuration and linting

## Folder Structure

```
src/
 ├── assets/           # Static assets
 ├── components/       # Reusable UI components
 │    └── tree/
 │        ├── TreeNode.tsx
 │        └── TreeView.tsx
 ├── types/            # TypeScript interfaces and types
 │    └── tree.ts
 ├── App.tsx           # Root component
 ├── main.tsx          # Entry point
 ├── index.css
 └── App.css
```

## Installation & Setup

```bash
# clone the repository
git clone <repo-url> ez-assignment
cd ez-assignment

# install dependencies
npm install

# run development server
npm run dev
```

> Open [http://localhost:5173](http://localhost:5173) to view in the browser.

## Available Scripts

In the project directory, you can run:

- `npm run dev` - Start development server
- `npm run build` - Create a production build
- `npm run preview` - Preview the production build locally
- `npm run lint` - (if configured) run ESLint

## How Add/Delete Works

Each tree node is represented by a `TreeNode` component that receives its data and callback handlers as props. Clicking the "Add" button appends a new child node by updating the parent node's state array. The "Delete" button removes the current node by invoking a handler passed down from its parent, ensuring operations propagate up the recursive tree.

## Responsive Behavior

Tailwind CSS utilities provide fluid spacing and flex layouts. The tree view collapses into a vertical stack on smaller screens, and touch targets are sized appropriately for mobile. The layout gracefully handles deep nesting without overflow issues.

## Future Improvements

- Drag-and-drop reordering of nodes
- Persisting tree state to local storage or backend
- Node rename/edit functionality
- Unit tests for component logic
- Dark mode support

## Author

**Your Name** – Frontend Developer

Feel free to fork, modify, or use this component in your own projects.
