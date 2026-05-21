# Educase India ReactJS Assignment

A responsive React.js application built for the Educase India assignment, implementing the PopX onboarding flow with user registration, login, and profile management screens.

## 🚀 Live Demo

Link: https://your-deployed-link.vercel.app

## 📌 Features

- Landing page with navigation
- User Signup form with validation
- Login functionality
- Profile page UI
- Reusable components (Button, InputField, Title)
- React Router navigation
- Dynamic button state handling
- Mobile-first fixed 375px layout design
- Pixel-perfect design implementation

## 🛠️ Tech Stack

- React.js
- Vite
- React Router DOM
- Tailwind CSS
- ESLint

## 📁 Project Structure

```
popx/
│
├── src/
│   ├── component/
│   │   ├── button.jsx
│   │   ├── InputField.jsx
│   │   └── Title.jsx
│   │
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   └── Profile.jsx
│   │
│   ├── assets/
│   │   ├── camra_icon.png
│   │   └── profile_pic.png
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

## 🔗 Routes

- `/` → Landing Page
- `/login` → Login Page
- `/signup` → Signup Page
- `/profile` → Profile Page

## 📱 Design Notes

- The app uses a fixed 375px canvas centered in the viewport to match the assignment UI design
- Designed as mobile-first layout for consistent UI experience
- All components are pixel-perfect to design specifications

## ⚙️ Installation & Setup

### 1. Clone repository

```bash
git clone https://github.com/your-username/popx.git
cd popx
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run development server

```bash
npm run dev
```

The application will be available at `http://localhost:5174`

## 📦 Build

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## 🔍 Linting

Check code quality with ESLint:

```bash
npm run lint
```

## 🚀 Deployment to Vercel

1. Push your code to GitHub
2. Connect your GitHub repository to Vercel
3. Vercel will automatically build and deploy your application

The app includes a `vercel.json` configuration file for proper SPA routing.

## 👨‍💻 Author

Chiranjeevi M
# PopX
