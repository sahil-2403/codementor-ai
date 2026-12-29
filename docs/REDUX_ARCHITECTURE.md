# Redux Toolkit Architecture

CodeMentor AI uses Redux Toolkit for authentication state shared across the application. Page-specific data and temporary UI state continue to use React state.

## Store configuration

The Redux store is configured in `frontend/src/store/store.js` with Redux Toolkit's `configureStore`.

The store currently registers one reducer:

| Store key | Reducer | Responsibility |
| --- | --- | --- |
| `auth` | `authSlice` | Current user, session initialization status, and authentication error |

The store is provided to the React application from `frontend/src/main.jsx` using `Provider` from `react-redux`.

## Authentication feature

Authentication Redux files are grouped under `frontend/src/store/features/auth/`:

- `authSlice.js` defines the authentication state, synchronous reducers, async request lifecycle handlers, and selectors.
- `authThunks.js` defines asynchronous authentication operations.
- `frontend/src/hooks/useAuth.js` keeps a familiar application hook for pages and components while reading from Redux and dispatching thunks.

The authentication state contains:

- `user`: the current authenticated user, or `null`.
- `isLoading`: whether the initial session check is in progress.
- `status`: the initial session request status.
- `error`: the latest authentication operation error message, when present.

## Async thunks and API services

The authentication thunks call the existing `authApi` service. They do not make Axios requests directly.

| Thunk | Existing API service method | Purpose |
| --- | --- | --- |
| `initializeSession` | `me`, then `refresh` and `me` if needed | Restore the cookie-based session |
| `loginUser` | `login` | Sign in with email and password |
| `googleLoginUser` | `googleLogin` | Sign in with an existing Google account |
| `registerUser` | `register` | Create an account without signing in |
| `googleRegisterUser` | `googleRegister` | Create a Google account and sign in |
| `logoutUser` | `logout` or `logoutAll` | End the current session or all sessions |

The slice handles each thunk's pending, fulfilled, and rejected lifecycle actions. Components can use `.unwrap()` through `useAuth` to handle rejected requests with their existing form-level error messages.

## Selectors and component usage

The authentication slice exports these selectors:

- `selectCurrentUser`
- `selectIsAuthenticated`
- `selectAuthLoading`

The `useAuth` hook uses `useSelector` to read authentication state and `useDispatch` to dispatch thunks and synchronous actions. Existing components continue using the familiar `useAuth` interface, including email login, Google login, email registration, Google registration, logout, user updates, and session reload.

## Axios and authentication behavior

The existing Axios service modules and configuration remain in place:

- `axiosInstance.js` continues to use `withCredentials`, CSRF request handling, and the existing response error normalization.
- `authApi.js` continues to define the existing authentication endpoints and request payloads.
- `AuthInterceptor.jsx` continues to refresh an expired session and clears the Redux user state if refresh fails.

Authentication remains cookie-based. Redux stores the user data returned by the backend; it does not store access tokens or refresh tokens. No backend endpoint or request contract is changed by this migration.

## State that remains local

Redux is not used for every piece of state. The following remain local because they belong to an individual page or interaction:

- Form values and validation state (React Hook Form).
- Modal, dropdown, and navigation visibility.
- Quiz answers and the current question index.
- Page-specific API data such as dashboard, roadmap, mentor, and progress data.
- Temporary upload state and file objects.

This keeps the global store focused on state that multiple parts of the application need.

## RTK Query

RTK Query is not used. The application uses Redux Toolkit's store, slices, and async thunks alongside its existing Axios API services.
