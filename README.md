# Youbloom React Demo App

A small React app built for the youbloom technical interview: phone login,
a searchable list of users from JSONPlaceholder, and a user detail page.

## Features

- Phone login with validation (required, +254 country code, 9 digits) and mock authentication
- Session kept in localStorage; the list and detail routes are protected
- Users fetched from the JSONPlaceholder API, with live search by name, username or email
- Detail page for each user with a link back to the list
- Loading and error states with a retry button
- Responsive layout (1, 2 or 3 columns) built with Tailwind CSS

## Tech stack

React 19, Vite, React Router 7, Context API, Tailwind CSS 4, Jest, React Testing Library

## start

Requirements: Node.js 20.19+ and npm.

~~~bash
git clone https://github.com/Juanesf14/youbloom-react-demo.git
cd youbloom-react-demo
npm install
npm run dev
~~~

Open http://localhost:5173 and sign in with the demo number **+254712345678**.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm test` | Run the unit tests (Jest + React Testing Library) |
| `npm run lint` | Lint the code with ESLint |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |

## Project structure

~~~text
src/
  components/   Reusable UI (UserCard, SearchBar, Loader, ErrorMessage, ProtectedRoute)
  context/      AuthContext and AuthProvider (session state)
  hooks/        useAuth, useFetch
  pages/        LoginPage, MainPage, DetailPage
  services/     API calls and mock login
  utils/        Pure functions: phone validation, user filtering
~~~

## Design decisions

- **Context API** instead of Redux: the only shared state is the session.
- **Client-side search**: the API returns 10 users, so filtering in memory is instant.
- **Detail fetched by id**: `/users/:id` works on refresh and as a direct link.
- **useFetch hook**: one place for loading, error and retry logic, with cleanup to avoid race conditions.
## Testing

Unit tests cover the phone validator, the search filter and the login flow
(validation errors, successful login and redirect).

## Possible improvements

- TypeScript
- React Query for caching and background refetching
- Debounced server-side search and pagination for larger datasets
- End-to-end tests with Playwright
- Real authentication (OTP by SMS, httpOnly cookies)
