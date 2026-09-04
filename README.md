# 🏥 HospiCare — Modern Healthcare & Appointment Platform

[![React](https://img.shields.io/badge/React-18.3-blue.svg?logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue.svg?logo=typescript)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF.svg?logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC.svg?logo=tailwind-css)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database%20%26%20Auth-3ECF8E.svg?logo=supabase)](https://supabase.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

**HospiCare** is a full-featured, modern healthcare platform designed to connect patients with top medical specialists. Built with React 18, TypeScript, Tailwind CSS, Radix UI / Shadcn, and Supabase backend integration, HospiCare streamlines online doctor appointment scheduling, patient profile management, and hospital operations.

---

## ✨ Features

- 🔍 **Doctor Discovery & Filtering**: Search top doctors by specialty, location, experience, and patient ratings.
- 📅 **Easy Appointment Booking**: Interactive modal for booking in-person or video consultations with instant confirmation.
- 👨‍⚕️ **Hospital & Doctor Portal**: Manage appointments, update status, and review patient medical histories.
- 👤 **Patient Dashboard**: Track upcoming consultations, medical records, and personal health metrics.
- 🔒 **Authentication System**: Dedicated login/signup workflows for both patients and healthcare providers.
- 📱 **Fully Responsive & Modern UI**: Built with dynamic design aesthetics, polished micro-interactions, dark/light themes, and accessible UI components.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, React Router v6
- **Styling & UI**: Tailwind CSS, Lucide Icons, Radix UI primitives, Shadcn UI components, Framer Motion
- **Backend / Database**: Supabase (PostgreSQL, Auth, Storage, Row-Level Security)
- **Build Tool**: Vite 5

---

## 📁 Project Structure

```text
├── public/                 # Static assets & favicon
├── src/
│   ├── components/         # Reusable UI components & dialogs
│   ├── contexts/           # Auth & app-level context providers
│   ├── hooks/              # Custom React hooks
│   ├── integrations/       # Supabase client & API integrations
│   ├── pages/              # Main route views (Patient, Hospital, Auth, Home)
│   ├── types/              # TypeScript type definitions
│   ├── App.tsx             # Application routes & layout
│   └── main.tsx            # Entry point
├── supabase/               # Supabase database migrations & SQL scripts
└── vite.config.ts          # Vite configuration
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have **Node.js (v18+)** and **npm** installed on your system.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/hospicare.git
   cd hospicare
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL="https://your-supabase-url.supabase.co"
   VITE_SUPABASE_PUBLISHABLE_KEY="your-supabase-anon-key"
   ```

4. **Run the Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:8080` in your browser.

---

## 💻 Building for Production

```bash
npm run build
```

The optimized production bundle will be generated in the `dist` folder.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
