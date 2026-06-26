# 👥 User Management Dashboard

A simple, responsive web app to view, add, edit, and delete user accounts. It's built with **Next.js** and **Tailwind CSS**, and uses the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/) for mock user data.

## ✨ Features
- **CRUD Operations**: Add new users, edit existing ones, or delete them.
- **Search & Filter**: Search users globally or filter them specifically by department.
- **Sortable Columns**: Click table headers to sort by Name, ID, or Department (ascending/descending).
- **Responsive Layout**: Works smoothly on mobile, tablet, and desktop screens.
- **Clean UI**: Uses modern Tailwind styling, smooth transitions, and clear input validation.

## 🛠️ Tech Stack
- **Next.js** (React 19, App Router)
- **Tailwind CSS** (for styling)
- **TypeScript** (for type safety)
- **Lucide React** (for icons)

## ⚙️ Getting Started

 Live Vercel Link - https://user-management-dashboard-kappa-seven.vercel.app/

 Locally -
### 1. Clone the repo
```bash
git clone <your-repo-link>
cd user-management-dashboard
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run it locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to see it running!

## 💡 How It Works & Assumptions
- **Mapping JSONPlaceholder Data**: The mock API gives us a single `name` and a `company.name` field. In the app, I split the `name` into **First Name** and **Last Name**, and used `company.name` as the **Department**.
- **Local State Management**: Since JSONPlaceholder is a mock API, any POST/PUT/DELETE requests won't save permanently to their servers. So, the app performs the network request first, and then updates the local React state (via custom hooks) so you can see the changes instantly in the UI.
- **Handling New User Actions**: Newly added users get local IDs starting from 11. Since the mock API doesn't support updating or deleting non-existent IDs (it throws a 500 error), the app handles updates/deletes for IDs > 10 locally with a simulated loading state.

## 🚧 Challenges Faced & How I Solved Them

While building this application, I ran into a few interesting challenges, especially when working with the mock JSONPlaceholder API:

1. **Mock API ID Collisions (New Users)**:
   * **Challenge**: When you add a new user via a `POST` request, the mock API always returns a fixed ID of `11`. If I tried to add a second user, it would also get ID `11`. This caused React to complain about duplicate keys and messed up our list state.
   * **Solution**: I wrote custom logic in the `useUsers` hook. After calling the API, I calculate a new, unique ID by finding the maximum ID currently in our list and adding 1 to it. This ensures all local users have unique IDs.

2. **Server Errors (500) on Updates & Deletions**:
   * **Challenge**: If you try to update or delete a newly created user (with ID 11 or higher), the mock API throws a `500 Internal Server Error` because those users don't actually exist on their servers.
   * **Solution**: I intercepted these requests in our custom React hook. If a user has an ID of 10 or less, the app makes the real API call. If the ID is 11 or higher, the app skips the network request and simulates a network delay (500ms) before updating the local state.

3. **Data Shape Differences**:
   * **Challenge**: The API returned a single `name` field, but the UI requested separate `First Name` and `Last Name` fields. Additionally, the department was buried inside a nested `company.name` object.
   * **Solution**: I created utility functions (`userTransform.ts`) to cleanly format the data right after fetching it, splitting the full name by space into first and last name. I also map it back to the API format before sending any updates.

4. **Syncing Filters, Search, Sorting, and Pagination**:
   * **Challenge**: Making sure that sorting, typing in the search bar, filtering by department, and paginating the results all worked together without lag or state bugs. For example, if a user filters the list and the number of results drops to 2, they shouldn't be left stranded on "Page 2" with an empty table.
   * **Solution**: I combined all of these filters into a single data pipeline using React's `useMemo` so it recalculates efficiently whenever any state changes. I also added a check that automatically resets the current page back to 1 if the filtered data size shrinks.

## 🔮 Future Improvements
If I had more time, I would:
- Connect to a real database (like PostgreSQL) and implement server-side pagination, sorting, and filtering.
- Use a library like React Query for cleaner data fetching and state caching.
- Add form validation schemas (like Zod) to make form handling more robust.

