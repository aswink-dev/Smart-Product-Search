# 🛍️ Smart Product Search

A modern React application that allows users to search products with a **debounced search** for better performance and user experience.

## 🚀 Features

- 🔍 Real-time product search
- ⏱️ 500ms Debounced API requests
- ⚡ Optimized API calls
- 📦 Product cards with image, price, rating, brand, and stock
- ⏳ Skeleton loading animation
- ❌ Error handling
- 📭 No results state
- 🎨 Responsive UI with Tailwind CSS
- 📱 Mobile-friendly design

---

## 🌐 Live Demo

🔗 **Live Website:** https://vercel.com/lunyferno/smart-product-search

---

## 📸 Screenshot

<img width="1366" height="987" alt="Smart-Product-Search" src="https://github.com/user-attachments/assets/820967fd-2369-44a7-b2ac-018ab7c209c1" />


---

## 🛠️ Tech Stack

- React (Vite)
- JavaScript (JSX)
- Axios
- Tailwind CSS
- DummyJSON API

---

## 📂 Project Structure

```
src/
│
├── components/
│   ├── Loader.jsx
│   ├── Message.jsx
│   ├── ProductCard.jsx
│   ├── ProductList.jsx
│   └── SearchBar.jsx
│
├── hooks/
│   └── useDebounce.js
│
├── services/
│   └── api.js
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🌐 API

DummyJSON Product Search API

```
https://dummyjson.com/products/search?q=
```

Example:

```
https://dummyjson.com/products/search?q=phone
```

---

## 📸 Features Preview

- Search products by name
- Product image
- Product title
- Product price
- Product rating
- Brand
- Stock availability
- Responsive product grid
- Loading skeleton
- Error and empty states

---



## ⚙️ Installation

Clone the repository

```bash
git clone (https://github.com/aswink-dev/Smart-Product-Search.git) 
```

Navigate to the project

```bash
cd smart-product-search
```

Install dependencies

```bash
npm install
```

Run the development server

```bash
npm run dev
```

Open

```
http://localhost:5173
```

---

## 💡 How Debouncing Works

- User types in the search input.
- The application waits **500 milliseconds** after the user stops typing.
- If the user types again before 500ms, the previous timer is cleared.
- Only the final search query triggers an API request.
- This minimizes unnecessary network requests and improves performance.

---

## 🎯 Learning Outcomes

- React Hooks (`useState`, `useEffect`)
- Custom Hooks (`useDebounce`)
- API Integration using Axios
- Debouncing
- Conditional Rendering
- Error Handling
- Responsive UI Design
- Component-Based Architecture

---

## 📄 License

This project is open-source and available under the MIT License.
