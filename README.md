# DevFusion Frontend

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Radix UI](https://img.shields.io/badge/Radix%20UI-161618?style=for-the-badge&logo=radix-ui&logoColor=white)

## 📋 Description

This project is the frontend client for **DevFusion**, a comprehensive enterprise purchase management system. It is built as a **Progressive Web App (PWA)** to ensure a modern, responsive, and seamless user experience across all devices.

The application allows users to manage purchase requests, track orders, and interact with the system through an intuitive and accessible interface.

## 🚀 Features

-   **Modern User Interface**: Built with [Radix UI](https://www.radix-ui.com/) and styled with [Tailwind CSS](https://tailwindcss.com/) for effortless accessibility and extensive customization.
-   **Responsive Design**: Fully responsive layout adapting to various screen sizes.
-   **PWA Support**: Progressive Web App capabilities for offline access and native-like experience.
-   **Form Management**: Robust form handling and validation using `react-hook-form` and `zod`.
-   **Data Visualization**: Charts and graphs powered by `recharts`.
-   **Interactive Elements**: Toast notifications, dialogs, dropdowns, and navigation menus.

## 🛠️ Tech Stack

-   **Framework**: [React 19](https://react.dev/)
-   **Build Tool**: [Vite](https://vitejs.dev/)
-   **Language**: [TypeScript](https://www.typescriptlang.org/)
-   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
-   **UI Components**: [Radix UI](https://www.radix-ui.com/) Primitives, [Lucide React](https://lucide.dev/) Icons
-   **State Management & Networking**: `axios`, `react-router-dom`
-   **Utilities**: `clsx`, `tailwind-merge`, `date-fns` (implied by usage)

## 📦 Installation

1.  **Clone the repository**
    ```bash
    git clone https://github.com/devfusion2025/front.git
    cd front
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

## ▶️ Usage

### Development Server
Start the development server with Hot Module Replacement (HMR):

```bash
npm run dev
```
The application will be available at `http://localhost:5173`.

### Build for Production
To build the application for production:

```bash
npm run build
```

### Preview Production Build
To locally preview the production build:

```bash
npm run preview
```

### Linting
To run the linter and fix issues:

```bash
npm run lint
```

## 🏗️ Project Structure

```
src/
├── components/     # Reusable UI components (buttons, inputs, layout, etc.)
├── hooks/          # Custom React hooks
├── lib/            # Utility libraries and configurations (utils, etc.)
├── pages/          # Application page components (routes)
├── routes/         # Routing definition and configuration
├── services/       # API integration service modules
├── utils/          # Helper functions
├── App.tsx         # Main application component
└── main.tsx        # Application entry point
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.
