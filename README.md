# VibeStay

VibeStay is a modern, full-stack Next.js application designed to streamline the out-of-home accommodation sector for students and professionals. It provides verified listings, 360° virtual tours, and digital rent agreements.

## Tech Stack
- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS v4, shadcn/ui inspired components
- **Database:** MongoDB (Mongoose)
- **Authentication:** NextAuth.js (Credentials + Google OAuth)
- **Features:** `pannellum-react` (360 tours), `jspdf` (digital agreements)

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd vibestay
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Setup:**
   Create a `.env.local` file in the root and add the following:
   ```env
   MONGODB_URI=mongodb://localhost:27017/vibestay
   NEXTAUTH_SECRET=your_super_secret_key_here
   NEXTAUTH_URL=http://localhost:3000
   GOOGLE_CLIENT_ID=your_google_client_id
   GOOGLE_CLIENT_SECRET=your_google_client_secret
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Features Included in MVPs
- Modern landing page with hero and feature sections.
- Role-based Dashboards (Student, Owner, Admin).
- Property Search and Filtering interface.
- Rich interactive Property Details Page.
- Integrated Virtual Tour component.
- Digital Rent Agreement (PDF generation) setup.
- Messaging UI schema and component.
