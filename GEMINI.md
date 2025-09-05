# GEMINI.md

## Project Overview

This is a frontend for a web application built with React, TypeScript, and Vite. It uses a modern tech stack including:

*   **UI Framework:** React
*   **Language:** TypeScript
*   **Build Tool:** Vite
*   **Styling:** Tailwind CSS with Radix UI components and lucide-react for icons.
*   **Routing:** React Router
*   **State Management:** Zustand
*   **Forms:** React Hook Form with Zod for validation.
*   **HTTP Client:** Axios
*   **Real-time Communication:** Socket.IO Client

The application features a responsive, dashboard-style layout with a collapsible sidebar, a top bar, and a main content area.

## Building and Running

*   **Install dependencies:**
    ```bash
    npm install
    ```
*   **Run the development server:**
    ```bash
    npm run dev
    ```
*   **Build for production:**
    ```bash
    npm run build
    ```
*   **Lint the code:**
    ```bash
    npm run lint
    ```
*   **Preview the production build:**
    ```bash
    npm run preview
    ```

## Development Conventions

*   **Component-Based Architecture:** The UI is built with reusable React components, located in `src/components`.
*   **Styling:** Utility-first CSS with Tailwind CSS is the primary styling method.
*   **State Management:** Global application state is managed with Zustand stores, found in `src/stores`.
*   **Path Aliases:** The project uses the `@` alias for the `src` directory for cleaner import paths.
*   **Code Quality:** ESLint is configured for code linting.
