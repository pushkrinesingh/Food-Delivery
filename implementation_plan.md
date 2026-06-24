# Implementation Plan - Authentication, Auth UI & Homepage

This plan details the implementation of credentials-based authentication (NextAuth, SQLite, bcrypt, Zod), a split-screen authentication UI (Login & Register), and a premium public homepage with a sticky glassmorphic Navbar, Hero Section, Cuisine Carousel, and Footer.

## User Review Required

> [!IMPORTANT]
> - **Next.js 16 Proxy Convention**: We will use the new `src/proxy.ts` convention (replacing `middleware.ts`) for session check and route redirects, exporting a named `proxy` function and a static matcher config.
> - **Session Provider Wrapper**: We will create `src/providers/AuthProvider.tsx` to wrap the app with NextAuth's `SessionProvider`.
> - **Cart Context Stub**: To support the Cart count in the Navbar (Step 6) without compile errors, we will initialize the global `CartProvider` and `useCart` in `src/context/CartContext.tsx`.

## Proposed Changes

### 1. Authentication Core

#### [NEW] [db.ts](file:///d:/Gen%20AI%20Project/src/lib/db.ts)
- Create a Prisma Client singleton to prevent multiple instance allocations during Next.js hot-reloads.

#### [NEW] [auth.ts](file:///d:/Gen%20AI%20Project/src/lib/auth.ts)
- Configure NextAuth `CredentialsProvider`:
  - Validate credentials against the database using `bcryptjs` for password hashing comparison.
  - Implement JWT and Session callbacks to pass `id` and `role` to client components.
- Setup TypeScript declaration module augmentations for custom properties on Session and User.

#### [NEW] [route.ts](file:///d:/Gen%20AI%20Project/src/app/api/auth/[...nextauth]/route.ts)
- Implement catchall API route handler to route authentication events.

#### [NEW] [route.ts](file:///d:/Gen%20AI%20Project/src/app/api/auth/register/route.ts)
- Implement register endpoint:
  - Validate input with Zod.
  - Verify email uniqueness against the SQLite `User` table.
  - Hash password with `bcryptjs` and save the user as `CUSTOMER` role.

#### [NEW] [proxy.ts](file:///d:/Gen%20AI%20Project/src/proxy.ts)
- Set up Next.js 16 Proxy middleware:
  - Restrict `/dashboard/:path*` to authenticated requests.
  - Redirect logged-in users away from `/login` and `/register`.

### 2. Session & Cart Provider Scaffolding

#### [NEW] [AuthProvider.tsx](file:///d:/Gen%20AI%20Project/src/providers/AuthProvider.tsx)
- Create client component wrapper for `SessionProvider`.

#### [NEW] [CartContext.tsx](file:///d:/Gen%20AI%20Project/src/context/CartContext.tsx)
- Initialize global React Context for Cart state to support item counting in the Navbar.

#### [MODIFY] [layout.tsx](file:///d:/Gen%20AI%20Project/src/app/layout.tsx)
- Wrap the app children with `AuthProvider` and `CartProvider`.

### 3. Authentication UI Pages

#### [NEW] [auth.css](file:///d:/Gen%20AI%20Project/src/app/(auth)/auth.css)
- Create dedicated stylesheet for split-screen layouts, glassmorphism input states, hover scaling, and animation keyframes.

#### [NEW] [layout.tsx](file:///d:/Gen%20AI%20Project/src/app/(auth)/layout.tsx)
- Auth layout with a premium foodie left split panel and the container for forms on the right.

#### [NEW] [page.tsx](file:///d:/Gen%20AI%20Project/src/app/(auth)/login/page.tsx)
- Login form with validation, NextAuth integration (`signIn`), loading states, and redirection.

#### [NEW] [page.tsx](file:///d:/Gen%20AI%20Project/src/app/(auth)/register/page.tsx)
- Registration form fields: Name, Email, Password, Phone, Address, with server-response feedback.

### 4. Navigation, Hero & Restaurant Listings

#### [NEW] [Navbar.tsx](file:///d:/Gen%20AI%20Project/src/components/Navbar.tsx)
- Sticky glassmorphism header, responsive burger menu, NextAuth session display, dynamic dashboard link, cart count indicator.

#### [NEW] [HeroSection.tsx](file:///d:/Gen%20AI%20Project/src/components/HeroSection.tsx)
- Bold headline, styling, search bar, floating emojis using deferred rendering `useState` and `useEffect` to prevent hydration mismatches.

#### [NEW] [CuisineCarousel.tsx](file:///d:/Gen%20AI%20Project/src/components/CuisineCarousel.tsx)
- Scrollable list of popular cuisines (Pizza, Sushi, Burgers, Healthy, Indian, Chinese).

#### [NEW] [Footer.tsx](file:///d:/Gen%20AI%20Project/src/components/Footer.tsx)
- Clean links, copyright, and social contact details.

#### [MODIFY] [page.tsx](file:///d:/Gen%20AI%20Project/src/app/page.tsx)
- Server component landing page:
  - Fetch popular restaurants (using Prisma client).
  - Render Navbar, Hero, Cuisine Carousel, Restaurant grid, and Footer.

---

## Verification Plan

### Automated Verification
- Verify code compiles with `npm run build` or `npx tsc --noEmit`.
- Run the dev server and test compilation correctness.

### Manual Verification
- Test registration flow using custom registration inputs.
- Test login verification matching incorrect and correct passwords.
- Test route security redirects to `/login` when trying to access `/dashboard`.
- Test dashboard redirection when logged in and visiting `/login` or `/register`.
