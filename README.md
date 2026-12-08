# Paradise Nursery Shopping Application

**Project Name:** Paradise Nursery (`e-plantShopping`)

## Overview

Paradise Nursery is a dynamic React and Redux Toolkit e-commerce web application for an online houseplant shop. Users can explore the landing page, learn about Paradise Nursery, browse curated houseplants organized into categories, add items to their shopping cart, and manage quantities or remove items with real-time price and badge updates.

## Key Features

- **Landing Page (`App.jsx` & `App.css`):** Full-bleed nursery background image, company title, welcome message, company story (`AboutUs.jsx`), and a **Get Started** button linking to the product catalog.
- **Product Listing (`ProductList.jsx`):**
  - Displays 18 unique houseplants grouped into 3 distinct categories (**Air Purifying Plants**, **Aromatic Fragrant Plants**, and **Low Maintenance & Succulents**), with 6 plants per category.
  - Each card shows a thumbnail image, plant name, description, unit price, and an **Add to Cart** button that disables once added and updates the cart badge.
  - Persistent navigation bar with links to **Home**, **Plants**, and **Cart** (with dynamic total item count).
- **Shopping Cart (`CartItem.jsx` & `CartSlice.jsx`):**
  - Redux Toolkit state management (`addItem`, `removeItem`, `updateQuantity`).
  - Displays each cart item's thumbnail, name, unit price, quantity controls (`+` / `-`), item subtotal, and a **Delete** button.
  - Displays the overall cart total amount, a **Continue Shopping** button, and a **Checkout** button showing a `"Coming Soon"` notification.

## Tech Stack

- React 18
- Redux Toolkit & React Redux
- Vite
- CSS3

## Getting Started

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```
