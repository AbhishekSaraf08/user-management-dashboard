# User Management Dashboard

A responsive and modern User Management Dashboard built with **Next.js** and **Tailwind CSS**. It allows users to view, add, edit, and delete user details by interacting with a mock backend API (`jsonplaceholder.typicode.com/users`).

## Features
- **View Users**: Displays a paginated list of users fetched from the mock API.
- **Add User**: A form with validation to simulate adding a new user.
- **Edit User**: Modify existing user details.
- **Delete User**: Remove users with a confirmation prompt.
- **Pagination**: Supports 10, 25, 50, and 100 rows per page. The mock API only provides 10 users, so the client automatically duplicates and extends the dataset up to 50 items to properly demonstrate pagination.
- **Filtering & Searching**: Global search across all fields and a specific column filter popup.
- **Sorting**: Clickable table headers to sort by any column in ascending/descending order.
- **Responsive Design**: Tailored layout for desktop, tablet, and mobile views.
- **Error Handling**: Handles simulated failed fetch operations gracefully.

## Tech Stack
- **Framework**: Next.js (App Router, React 18)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Language**: TypeScript
- **Testing**: Jest & React Testing Library

## Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. **Clone the repository**:
   ```bash
   git clone <repository_url>
   cd user-management-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Run unit tests**:
   ```bash
   npm test
   ```

5. **Build for production**:
   ```bash
   npm run build
   npm start
   ```

## Assumptions Made
1. **Mapping API Data to UI Requirements**: `jsonplaceholder` provides `name` and `company.name` but not explicitly "First Name", "Last Name", and "Department". The application derives `firstName` and `lastName` by splitting the `name` field, and uses `company.name` for `department`.
2. **Pagination Demonstration**: Since the mock API only returns 10 users, I duplicated the records on the client-side fetch service to populate a list of 50 users. This makes testing pagination limits (25, 50) and scrolling realistic.
3. **Mocking State Changes**: POST, PUT, and DELETE requests are sent to the API, but since the JSONPlaceholder API does not truly persist data, state is managed locally in React (`useUsers` hook) after a successful network call to reflect changes instantly on the UI (Optimistic Updates). PUT requests to IDs > 10 fail on the mock API, so the app fakes a network delay for those artificially generated IDs.

## Reflection & Future Improvements

### Challenges Faced
- **Mock API Constraints**: The biggest challenge was JSONPlaceholder's static nature. It only has 10 users and does not support complex combined query params for server-side sorting and filtering. To solve this, I fetched the list once, duplicated it to have enough items for pagination, and implemented searching, filtering, and sorting purely on the client-side via a `useMemo` block.
- **Unique IDs for New Users**: POSTing to `/users` always returns an object with `id: 11`. Handling multiple new users meant I had to manually generate unique IDs on the client side to prevent React `key` collision warnings.

### Improvements with More Time
- **Server-Side Processing**: If connected to a real database (e.g., PostgreSQL via Prisma), I would migrate pagination, filtering, and sorting to the server-side to improve performance for large datasets.
- **Advanced State Management**: For a larger app, using **React Query (@tanstack/react-query)** would simplify the data fetching, caching, and optimistic UI updates significantly over standard `fetch` + `useState`.
- **Form Management & Validation Validation**: Integrating **React Hook Form** + **Zod** for robust schema-based validation. Currently, the validation is handled by plain React state, which works fine for small forms but scales poorly.
- **E2E Testing**: Adding Cypress or Playwright tests to simulate user flows (e.g., end-to-end add/edit/delete flows).
