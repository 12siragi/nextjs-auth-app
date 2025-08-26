# Next.js Authentication App
<img width="980" height="449" alt="image" src="https://github.com/user-attachments/assets/d7a0441a-4779-42db-af83-6644f9d8fb77" />

A Next.js application with Supabase authentication flow built using TypeScript and Tailwind CSS.

## Features

- User authentication (login/register) with Supabase
- Protected routes and session management
- Responsive UI with Tailwind CSS
- TypeScript for type safety
- Context-based state management

## Project Structure

```
├── app/
│   ├── auth/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── AuthForm.tsx
├── context/
│   └── AuthContext.tsx
├── lib/
│   └── supabaseClient.ts
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── postcss.config.js
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env.local` file in the root directory with your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous/public key

## Authentication Flow

1. **Login**: Users can sign in with email and password
2. **Register**: New users can create accounts
3. **Session Management**: Automatic session tracking and state management
4. **Protected Routes**: Authentication state available throughout the app

## Components

- **AuthForm**: Reusable form component for login/register
- **AuthContext**: React context for authentication state
- **Layout**: Root layout with authentication provider

## Technologies Used

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Supabase
- PostCSS
