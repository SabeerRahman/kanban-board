# Kanban Board

**Live Demo:** [https://kanban-board-phi-sage.vercel.app](https://kanban-board-phi-sage.vercel.app)

A responsive, production-ready Kanban board built with React, TypeScript, and Tailwind CSS. Features drag-and-drop task management, real-time search, priority labels, and persistent storage.

## Features

- **Drag & Drop** — Reorder tasks within columns and move them across columns. Reorder columns themselves. Powered by [@dnd-kit](https://dndkit.com).
- **Task Priority** — Assign Low, Medium, or High priority to each task with color-coded badges. Click the badge to cycle through levels.
- **Live Search** — Filter tasks across all columns in real time as you type.
- **Local Storage Persistence** — Board state (columns and tasks) is automatically saved and restored on page reload.
- **Inline Editing** — Click any column title or task to edit it directly. Press Enter to save, Shift+Enter for new lines in tasks.
- **Responsive Design** — Columns stack vertically on mobile and scroll horizontally on desktop.

## Tech Stack

| Tool | Purpose |
|---|---|
| React 19 | UI framework |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling |
| @dnd-kit | Drag and drop |
| Vite | Build tool |

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── KanbanBoard.tsx   # Root state, drag logic, search, localStorage
│   ├── ColumnContainer.tsx  # Column UI, sortable wrapper
│   └── TaskCard.tsx      # Task UI, priority badge, inline edit
├── icons/
│   ├── PlusIcon.tsx
│   └── Trash.tsx
└── types.ts              # Shared types (Column, Task, Priority)
```

## Usage

- **Add Column** — Click the "Add Column" button
- **Add Task** — Click "Add Task" at the bottom of any column
- **Edit** — Click a column title or task content to edit inline
- **Delete** — Hover a task or column to reveal the trash icon
- **Priority** — Click the priority badge on a task to cycle Low → Medium → High
- **Search** — Type in the search bar to filter tasks across all columns
- **Drag** — Drag tasks between columns or drag columns to reorder
