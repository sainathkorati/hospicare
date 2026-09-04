# 🏥 HospiCare — Healthcare & Doctor Appointment Platform

HospiCare is a modern, full-stack healthcare web application designed to seamlessly connect patients with doctors and hospitals. It provides end-to-end appointment scheduling, video consultations, medical records management, and role-based access for both patients and healthcare providers.

---

## ✨ Features

- **Patient Portal**:
  - Search & filter doctors by specialty, location, and rating.
  - Easy 4-step appointment booking.
  - Video consultation scheduling.
  - Personal health record management and profile customization.
  - Instant appointment status updates.

- **Hospital & Doctor Portal**:
  - Comprehensive hospital dashboard for managing patient requests.
  - Upload & view medical reports/prescriptions.
  - Real-time appointment status management (Confirmed, Pending, Completed).

- **Authentication & Security**:
  - Dedicated authentication flows for Patients and Hospitals.
  - Role-based access control backed by Supabase Auth and PostgreSQL RLS policies.

- **Responsive Design & UX**:
  - Built with modern UI components, smooth animations, and dynamic feedback toasts.

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Components & Styling**: Tailwind CSS, shadcn/ui, Framer Motion, Lucide Icons
- **State Management & Data Fetching**: TanStack React Query
- **Backend & Database**: Supabase (PostgreSQL, Auth, Storage)

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_GITHUB_USERNAME/hospicare.git
   cd hospicare
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
   ```

4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:8080` in your browser.

---

## 🗄️ Database Setup

SQL migration scripts are included in the repository for quick database initialization:
- `SETUP_NEW_DB.sql`: Table definitions, Enums, RLS policies, and initial schema setup.
- `FIX_DATABASE.sql`: Automatic user profile creation triggers for Supabase Auth.

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
