# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# React Internship Assignment

This is a **React single-page application** demonstrating proficiency in state management, form handling, dynamic UI, timers, and live search.

---

## Features / Tasks

1. **Enhanced Todo App**
   - Add, complete, delete, and filter tasks
   - Persist tasks in `localStorage`
   - Priority support and dynamic filtering (`all`, `active`, `completed`)

2. **Form Handling & Validation**
   - Form with Name, Email, ID, Password
   - Inline validation for required fields and email format
   - Show/Hide password toggle
   - Display submitted data below form and clear inputs after submission

3. **Dynamic Multi-Input Progress Bar**
   - Multiple inputs (0–100)
   - Main bar fills based on average of sub-bars
   - Sub-bars show individual input values
   - Dynamic color based on value: `<40%` red, `40–70%` yellow, `>70%` green
   - Smooth animation on value change

4. **Advanced Countdown Timer System**
   - Configurable input for starting time (seconds)
   - Buttons: Start, Pause, Resume, Reset
   - Millisecond display and status: Running, Paused, Completed
   - Persistence: timer resumes correctly after page refresh
   - “Time’s up!” message on completion

5. **Live Search with Highlighting**
   - Search through a predefined list of names
   - Case-insensitive search
   - Highlight all occurrences of query
   - Show count of results or “No matches found”

---

## Tech Stack

- **React** (Vite)
- **Tailwind CSS**
- **LocalStorage API**
- **Node.js** (>=20.19)
- **npm** (>=10.8.2)

---

## Getting Started

### Prerequisites

Check Node.js and npm versions:

```bash
node -v
npm -v

Installation

1. Clone the repository: 
git clone <repository-url>
cd my-assignment

2. Install dependencies:
npm install

3. Start the development server:
npm run dev

4. Open in browser (usually at http://localhost:5173/)


Assumptions & Decisions

Todo App: Tasks stored as {id, text, completed, priority}; localStorage used for persistence.

Form Handling: Email validated with regex; password toggle implemented via input type change.

Progress Bar: Main bar uses average of inputs; input values clamped to 0–100; colors indicate progress.

Advanced Timer: Timestamp-based calculation ensures accuracy; state persists on page reload.

Search Highlighting: All occurrences highlighted using regex; case-insensitive search; displays count or "No matches found".


Limitations / Trade-offs

Millisecond-level updates may vary depending on browser performance.

No backend; all data lost if localStorage is cleared.

Regex-based search does not escape special characters (e.g., . or *).

Multi-progress bar assumes equal weighting for average calculation.

Project Structure:

src/
├── components/
│   ├── Todo/
│   │   ├── TodoApp.jsx
│   │   ├── TodoItem.jsx
│   │   └── FilterControls.jsx
│   ├── Forms/
│   │   └── UserForm.jsx
│   ├── Progress/
│   │   └── MultiProgressBar.jsx
│   ├── Timer/
│   │   └── CountdownTimer.jsx
│   └── Search/
│       └── SearchList.jsx
├── hooks/
│   └── useLocalStorage.js (Custom hook for persistence)
├── App.jsx
└── main.jsx


