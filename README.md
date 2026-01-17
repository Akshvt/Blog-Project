# CA Monk Blog

A modern blog application built with **React**, **TypeScript**, **TanStack Query**, **Tailwind CSS**, and **shadcn/ui**. Features a beautiful two-panel layout with dark/light mode support.

![Light Mode](https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg)

## ✅ Requirements Checklist

### Technologies Used
- [x] **React 19** - UI framework
- [x] **TypeScript** - Type-safe development
- [x] **TanStack Query** - Server state management
- [x] **Tailwind CSS** - Utility-first styling
- [x] **shadcn/ui** - Modern UI components
- [x] **Vite** - Build tool
- [x] **JSON Server** - Mock REST API

### Core Features
- [x] **Get All Blogs** (`GET /blogs`) - Blog list with loading & error states
- [x] **Get Blog by ID** (`GET /blogs/:id`) - Single blog detail view
- [x] **Create New Blog** (`POST /blogs`) - Form with validation + query invalidation

### UI/UX Features
- [x] Responsive two-panel layout (mobile & desktop)
- [x] Dark/Light mode toggle with localStorage persistence
- [x] Loading skeletons for content loading
- [x] Error handling with user-friendly messages
- [x] Category-specific badge colors
- [x] Card hover animations
- [x] Reading time estimates
- [x] Glassmorphism header effects
- [x] Smooth theme transitions
- [x] Custom scrollbars

---

## ⭐ Additional Features (Beyond Requirements)

### 🌙 Dark Mode
**Purpose:** Provides a comfortable viewing experience in low-light environments and reduces eye strain.

**Benefits:**
- Seamless toggle between light and dark themes
- Preference saved to localStorage (persists across sessions)
- Respects system preference on first visit
- Smooth CSS transitions for theme switching

### 🗑️ Delete Blog Option
**Purpose:** Allows users to remove unwanted blog posts from the list.

**Benefits:**
- Delete button appears on hover (trash icon)
- Visual feedback with red highlight on hover
- Prevents accidental clicks with confirmation hover state
- Automatically clears selection if deleted blog was being viewed

### 💾 LocalStorage Optimization
**Purpose:** Persists user-created blogs across page reloads without requiring server changes.

**Benefits:**
- New blogs saved instantly to localStorage
- Survives page refreshes and browser restarts
- No data loss during development/testing
- Seamless integration with existing API data
- Sorted by date (newest first)

### ✍️ Author Attribution
**Purpose:** Displays author name for each blog post and allows users to add their name when creating posts.

**Benefits:**
- Author section at the bottom of each blog with avatar
- Author name input field in blog creation form
- Required field validation
- "Written by" styled display

### 🔗 Share Article
**Purpose:** Enables users to easily share blog posts with others.

**Benefits:**
- One-click share button copies URL to clipboard
- Visual feedback when link is copied
- Works across all devices
- Positioned prominently below blog title

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18 or higher
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd Frontend-Interview

# Install dependencies
npm install
```

### Running the Application

**Terminal 1 - Start JSON Server (Backend API):**
```bash
npm run server
```
API runs on `http://localhost:3001`

**Terminal 2 - Start Development Server:**
```bash
npm run dev
```
App runs on `http://localhost:5173`

---

## 📁 Project Structure

```
src/
├── api/
│   └── blogs.ts              # API layer with axios
├── components/
│   ├── BlogList.tsx          # Blog list sidebar
│   ├── BlogDetail.tsx        # Blog content view
│   ├── CreateBlogForm.tsx    # New blog modal form
│   └── ui/                   # shadcn/ui components
│       ├── badge.tsx
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── skeleton.tsx
│       └── textarea.tsx
├── hooks/
│   └── useBlogs.ts           # TanStack Query hooks
├── lib/
│   └── utils.ts              # Utility functions (cn)
├── types/
│   └── blog.ts               # TypeScript interfaces
├── App.tsx                   # Main app with theme toggle
├── main.tsx                  # Entry point
└── index.css                 # Tailwind + CSS variables
```

---

## 🎯 Features

### Blog List
- Displays all blogs in a scrollable sidebar
- Category badges with distinct colors
- Date and description preview
- Hover animations with selection state
- **Delete button** (trash icon) on hover
- Loading skeleton while fetching

### Blog Detail
- Full cover image with gradient overlay
- Reading time estimation
- Formatted date display
- Rich typography for content
- Smooth fade-in animations

### Create Blog
- Modal form with validation
- Category selection (multi-select badges)
- Cover image URL with preview
- Content textarea
- Success toast and auto-refresh

### Theme Toggle
- Sun/Moon icon button
- Persists preference to localStorage
- Respects system preference on first load
- Smooth CSS transitions

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI Components |
| TypeScript | Type Safety |
| TanStack Query v5 | Data Fetching & Caching |
| Tailwind CSS v3 | Styling |
| shadcn/ui | UI Component Library |
| Lucide React | Icons |
| Axios | HTTP Client |
| Vite | Build Tool |
| JSON Server | Mock Backend |

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/blogs` | Get all blogs |
| GET | `/blogs/:id` | Get blog by ID |
| POST | `/blogs` | Create new blog |
| DELETE | `/blogs/:id` | Delete a blog |

### Sample Blog Object

```json
{
  "id": "1",
  "title": "Future of Fintech",
  "category": ["FINANCE", "TECH"],
  "description": "Exploring how AI and blockchain are reshaping financial services",
  "date": "2026-01-11T09:12:45.120Z",
  "coverImage": "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
  "content": "Full blog content..."
}
```

---

## 🎨 Theme Customization

The app uses CSS variables for theming. Edit `src/index.css` to customize:

- `--primary` - Primary brand color
- `--background` - Background color
- `--foreground` - Text color
- `--card` - Card background
- `--muted` - Muted elements
- `--border` - Border color

Both light and dark themes are defined with separate variable sets.

---

## 📝 Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run server` | Start JSON Server |
| `npm run lint` | Run ESLint |

---

## 📄 License

This project is for interview/assessment purposes.

---

Made with ❤️ using React + TypeScript + TanStack Query + Tailwind CSS + shadcn/ui
