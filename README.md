# ALX Listing App

## 📌 Overview

**ALX Listing App** is a simplified Airbnb-style listing page built using **Next.js**, **TypeScript**, and **Tailwind CSS**. This project serves as the foundational structure for creating a responsive and reusable UI, including components like cards and buttons for showcasing property listings.

---

## 🚀 Tech Stack

- **Next.js** – React framework for production
- **TypeScript** – Type-safe JavaScript
- **Tailwind CSS** – Utility-first CSS for rapid UI development
- **ESLint** – Code linting and formatting

---

## 📁 Project Structure

alx-listing-app/
│
├── pages/ # Next.js pages (Routing based on file system)
│ └── index.tsx # Main landing page using Card and Button components
│
├── components/
│ └── common/
│ ├── Card.tsx # Reusable Card component for property listings
│ └── Button.tsx # Reusable Button component for actions
│
├── interfaces/
│ └── index.ts # TypeScript interfaces (e.g., CardProps, ButtonProps)
│
├── constants/
│ └── index.ts # Application constants (API URLs, text labels, etc.)
│
├── public/
│ └── assets/ # Static assets like images and icons
│ └── placeholder.png # Example placeholder image for listings
│
├── styles/
│ └── globals.css # Tailwind CSS base imports
│
├── tailwind.config.js # Tailwind CSS configuration
├── tsconfig.json # TypeScript configuration
├── .eslintrc.json # ESLint configuration
├── README.md # Project documentation
└── package.json # Project metadata and dependencies

---

## 🖼️ Features

- Responsive listing layout
- Reusable `Card` and `Button` components
- Styled with Tailwind CSS
- Type-safe with TypeScript
- Organized and maintainable codebase

---

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Otavie/alx-listing-app.git
cd alx-listing-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the development server

```bash
npm run dev
```

### 4. Open in browser

Visit: http://localhost:3000
