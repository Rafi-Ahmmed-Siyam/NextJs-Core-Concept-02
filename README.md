# ⚛️ Next.js Core Concepts - Part 2

## 📘 Topics Covered

### 🧩 1. Server Components
- By default, all components in the Next.js App Router are Server Components.  
- They render on the server side, which makes them SEO friendly.  
- React hooks or event handlers like `onClick`, `onChange` cannot be used here.  
- Mainly used for **data fetching**, **page rendering**, and **SEO optimization**.

---

### ⚙️ 2. Client Components
- Must start with `'use client'` at the top of the file.  
- Render on the **browser side** and handle interactivity.  
- Can use React hooks and event handlers.  
- Commonly used for **UI interactions**, **form inputs**, and **button clicks**.

---

### 🌐 3. Data Fetching (Server Side)
- Data can be fetched directly using `fetch()` inside Server Components.  
- These components can be declared as **async functions**.  
- For dynamic data, caching should be disabled using `cache: 'no-store'`.

---

### 🧭 4. useRouter() Hook
- Imported from `next/navigation`.  
- Works **only inside Client Components**.  
- Main purposes:
  - Navigate to other routes.  
  - Dynamically update the URL.

---

### 🗺️ 5. usePathname() Hook
- Used to get the **current route path**.  
- Can only be used inside a Client Component.  
- Example output: `/meals`.

---

### 🔍 6. useSearchParams() Hook
- Used to **read query parameters** from the URL (e.g., `?search=chicken`).  
- Works only in Client Components.  
- The `.get()` method is used to extract specific parameter values.

---

### 💡 7. searchParams Props (Server Component)
- In Server Components, `searchParams` comes as a **prop**.  
- Allows access to query parameter data directly from the URL.  
- Commonly used for **fetching data dynamically** based on search parameters.

---

### 🔗 8. URLSearchParams
- A **built-in JavaScript class** for working with query strings.  
- Converts an object into a query string format.  
  - Example: `{ search: 'fish' }` → `"search=fish"`.  
- Often used with the Router to dynamically update URLs.

---

## 🧱 Summary
In this module, you learned:
- The difference between **Server and Client Components**  
- How **data fetching** works in Server Components  
- How to use `useRouter`, `usePathname`, and `useSearchParams`  
- How to create and update queries with `URLSearchParams`  
- How to use `searchParams` for **dynamic data rendering**

---

📅 **Module:** Next.js Core Concepts (Part 2)  
💡 **Focus:** Dynamic routing, data fetching, and URL-based state management in Next.js  
