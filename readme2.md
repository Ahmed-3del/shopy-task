# ShopHub - Modern E-commerce Shopping Platform

<div align="center">

![ShopHub Logo](https://img.shields.io/badge/ShopHub-E--commerce-blue?style=for-the-badge&logo=shopping-cart)

[![Next.js](https://img.shields.io/badge/Next.js-15.4.5-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2.0-purple?style=flat-square&logo=redux)](https://redux-toolkit.js.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Latest-black?style=flat-square)](https://ui.shadcn.com/)

**A modern, responsive e-commerce shopping platform built with Next.js, TypeScript, and cutting-edge web technologies.**

[🚀 Live Demo](#getting-started) • [📖 Documentation](#documentation) • [🛠️ Features](#features) • [🤝 Contributing](#contributing)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [API Integration](#api-integration)
- [State Management](#state-management)
- [UI Components](#ui-components)
- [Responsive Design](#responsive-design)
- [Performance Optimization](#performance-optimization)
- [Testing](#testing)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## 🌟 Overview

ShopHub is a comprehensive e-commerce shopping platform that demonstrates modern web development practices and provides a seamless shopping experience. Built with Next.js 15 and TypeScript, it features a robust product catalog, advanced filtering capabilities, persistent shopping cart, and responsive design that works flawlessly across all devices.

The application integrates with the DummyJSON API to provide realistic product data and showcases best practices in React development, state management with Redux Toolkit, and modern UI design with shadcn/ui components.

### Key Highlights

- **🎯 User-Centric Design**: Intuitive interface designed for optimal user experience
- **⚡ Performance Optimized**: Fast loading times with Next.js optimization features
- **📱 Fully Responsive**: Seamless experience across desktop, tablet, and mobile devices
- **🔄 Real-time Updates**: Dynamic product filtering and cart management
- **💾 Persistent State**: Shopping cart persists across browser sessions
- **🎨 Modern UI**: Clean, professional design using shadcn/ui components
- **🔍 Advanced Search**: Powerful search and filtering capabilities
- **🛒 Complete Shopping Flow**: From product discovery to checkout

## ✨ Features

ShopHub offers a rich set of features designed to provide a complete and engaging e-commerce experience:

### Product Display & Navigation

- **Extensive Product Catalog**: Browse a wide range of products fetched from the DummyJSON API, displayed in an attractive and easy-to-navigate grid layout. Each product card provides essential information at a glance, including name, price, discount, and rating.
- **Detailed Product Pages**: Click on any product to view its dedicated detail page. These pages offer high-resolution images (with a gallery for multiple views), a comprehensive description, detailed pricing (including original and discounted prices, and savings), stock availability, and brand/category information.
- **Image Optimization**: Leverages Next.js Image component for efficient and optimized image loading, ensuring fast page loads and a smooth visual experience.

### Search & Filtering

- **Powerful Product Search**: Easily find products by typing keywords into the search bar. The search functionality is integrated with the DummyJSON API to provide accurate and relevant results.
- **Category Filtering**: Filter products by various categories (e.g., 'smartphones', 'laptops', 'fragrances') to narrow down the selection. Categories are dynamically fetched from the API.
- **Price Range Filtering**: Refine product listings by setting a minimum and maximum price range using an intuitive slider. This allows users to quickly find products within their budget.
- **Sorting Options**: Sort products based on different criteria such as name (A-Z), price (low to high, high to low), and rating (high to low), providing flexibility in how users view products.
- **Active Filters Display**: Clearly shows all active search terms and filters, with options to easily clear individual filters or reset all filters at once.

### Shopping Cart & Checkout

- **Persistent Shopping Cart**: Add products to the shopping cart, and your selections will be saved even if you close the browser or navigate away, thanks to Redux Persist. The cart icon in the header dynamically updates to show the number of items in the cart.
- **Cart Management**: Within the cart sidebar, users can view all added items, adjust quantities (increment/decrement), and remove items. Each item displays its individual price and total based on quantity.
- **Real-time Cart Summary**: The cart automatically calculates and displays the subtotal, estimated tax, and total amount, providing a clear overview of the order.
- **Seamless Checkout Process**: A user-friendly checkout form guides customers through providing contact information, shipping address, and payment details. The process includes a simulated payment gateway and provides an order confirmation upon successful completion.

### User Interface & Experience

- **Modern & Clean Design**: Built with shadcn/ui components, ensuring a consistent, aesthetically pleasing, and professional user interface. The design adheres to modern UI/UX principles, focusing on clarity and ease of use.
- **Fully Responsive Layout**: The entire application is designed to be fully responsive, adapting seamlessly to different screen sizes and orientations. Whether on a desktop, tablet, or mobile phone, the layout and functionality remain optimal.
- **Intuitive Navigation**: A clear header with a prominent logo, search bar, and cart access ensures easy navigation throughout the site.
- **Interactive Elements**: Incorporates subtle hover effects, smooth transitions, and other micro-interactions to enhance the user experience and provide visual feedback.

## 💻 Technology Stack

ShopHub is built using a robust and modern technology stack, leveraging the latest advancements in web development to deliver a high-performance and scalable application:

- **[Next.js 15](https://nextjs.org/)**: A React framework for building server-side rendered and statically generated web applications. It provides features like file-system routing, API routes, and image optimization, crucial for building performant e-commerce sites.
- **[TypeScript](https://www.typescriptlang.org/)**: A superset of JavaScript that adds static typing. TypeScript enhances code quality, improves maintainability, and helps catch errors during development, especially in larger applications.
- **[React](https://react.dev/)**: A JavaScript library for building user interfaces. React's component-based architecture allows for the creation of reusable UI elements, speeding up development and improving consistency.
- **[Redux Toolkit](https://redux-toolkit.js.org/)**: The official, opinionated, batteries-included toolset for efficient Redux development. It simplifies state management by providing utilities to write Redux logic with less boilerplate, including `createSlice` for defining reducers and actions, and `createAsyncThunk` for handling asynchronous operations.
- **[Redux Persist](https://github.com/rt2zz/redux-persist)**: A library that enables the Redux store to be saved to persistent storage (like local storage) and rehydrated upon application launch. This ensures that the user's cart data remains intact even after closing and reopening the browser.
- **[Tailwind CSS](https://tailwindcss.com/)**: A utility-first CSS framework that allows for rapid UI development by composing classes directly in the markup. It provides a highly customizable and efficient way to style components and ensure responsive design.
- **[shadcn/ui](https://ui.shadcn.com/)**: A collection of re-usable components built using Radix UI and Tailwind CSS. These components are designed to be easily customizable and provide a consistent, modern look and feel to the application.
- **[Lucide React](https://lucide.dev/)**: A collection of beautiful and customizable open-source icons, used throughout the application for various UI elements like shopping cart, search, and filter icons.
- **[DummyJSON](https://dummyjson.com/)**: A free and open-source API used to provide mock product data for the application. It offers endpoints for products, categories, and search, making it ideal for development and testing purposes.

## 🚀 Getting Started

Follow these steps to set up and run the ShopHub project locally on your machine.

### Prerequisites

Ensure you have the following installed:

- **Node.js** (version 18.x or higher)
- **npm** (comes with Node.js)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/your-username/shophub.git
   cd shophub
   ```

   _(Note: Replace `https://github.com/your-username/shophub.git` with the actual repository URL if this project is hosted on GitHub.)_

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Configure Next.js Image Domains:**

   Ensure that `next.config.js` includes the `dummyjson.com` and `cdn.dummyjson.com` hostnames for image optimization. This should already be configured if you followed the project setup, but verify its presence:

   ```javascript
   /** @type {import("next").NextConfig} */
   const nextConfig = {
     images: {
       remotePatterns: [
         {
           protocol: "https",
           hostname: "cdn.dummyjson.com",
           port: "",
           pathname: "/**",
         },
         {
           protocol: "https",
           hostname: "dummyjson.com",
           port: "",
           pathname: "/**",
         },
       ],
     },
   };

   module.exports = nextConfig;
   ```

### Running the Development Server

To start the development server, run the following command:

```bash
npm run dev
```

This will start the Next.js development server, typically accessible at `http://localhost:3000`.

Open your web browser and navigate to `http://localhost:3000` to view the application.

### Building for Production

To build the application for production, use the following command:

```bash
npm run build
```

This command compiles the application into an optimized build for deployment.

### Running in Production Mode

After building, you can run the application in production mode:

```bash
npm run start
```

This will serve the optimized production build.

## 📂 Project Structure

The project follows a standard Next.js application structure, with a clear separation of concerns to enhance maintainability and scalability:

```
shophub/
├── public/                     # Static assets (images, fonts, etc.)
├── src/                        # Main application source code
│   ├── app/                    # Next.js App Router pages and layouts
│   │   ├── layout.tsx          # Root layout for the application
│   │   ├── page.tsx            # Main landing page (product listing)
│   │   └── product/[id]/       # Dynamic route for individual product detail pages
│   │       └── page.tsx
│   ├── components/             # Reusable React components
│   │   ├── cart/               # Components related to the shopping cart
│   │   │   ├── CartItem.tsx
│   │   │   ├── CartSidebar.tsx
│   │   │   └── CheckoutForm.tsx
│   │   ├── filters/            # Components for search and filtering
│   │   │   ├── FilterSidebar.tsx
│   │   │   ├── MobileFilters.tsx
│   │   │   └── SearchResults.tsx
│   │   ├── layout/             # Layout components (Header, main layout)
│   │   │   ├── Header.tsx
│   │   │   └── Layout.tsx
│   │   ├── product/            # Components for product display
│   │   │   ├── ProductCard.tsx
│   │   │   └── ProductList.tsx
│   │   └── providers/          # Context providers (e.g., ReduxProvider)
│   │       └── ReduxProvider.tsx
│   ├── services/               # API service functions
│   │   └── api.ts              # Functions for interacting with DummyJSON API
│   ├── store/                  # Redux store configuration and slices
│   │   ├── cartSlice.ts        # Redux slice for cart state management
│   │   ├── filterSlice.ts      # Redux slice for filter state management
│   │   ├── index.ts            # Main Redux store configuration
│   │   └── productSlice.ts     # Redux slice for product state management
│   └── types/                  # TypeScript type definitions
│       └── index.ts            # Global type interfaces
├── next.config.js              # Next.js configuration file
├── package.json                # Project dependencies and scripts
├── postcss.config.js           # PostCSS configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
└── README.md                   # Project documentation
```

## 🔗 API Integration

ShopHub seamlessly integrates with the [DummyJSON API](https://dummyjson.com/) to fetch product data. The `src/services/api.ts` file encapsulates all API calls, providing a clean and organized way to interact with the backend. This approach ensures that the UI components remain decoupled from the data fetching logic, promoting better maintainability and testability.

Key API endpoints utilized:

- `/products`: Fetches a list of all products, with support for pagination.
- `/products/category/{category}`: Retrieves products belonging to a specific category.
- `/products/search?q={query}`: Performs a search for products based on a given query string.
- `/products/{id}`: Fetches details for a single product by its ID.
- `/products/categories`: Retrieves a list of all available product categories.

The `api.ts` service also includes utility functions for client-side filtering by price range and sorting, which are applied to the data fetched from the API to provide dynamic filtering capabilities without requiring additional API calls for every filter change.

## 📊 State Management

ShopHub utilizes **Redux Toolkit** for efficient and predictable state management across the application. Redux Toolkit simplifies common Redux patterns and reduces boilerplate code, making state logic easier to write and understand.

### Redux Slices

The application state is organized into several distinct slices, each managing a specific part of the application data:

- **`productSlice.ts`**: Manages the state related to products, including the list of products, loading status, errors, and available categories. It includes asynchronous thunks (`createAsyncThunk`) for fetching products, products by category, searching products, and fetching categories from the DummyJSON API.
- **`cartSlice.ts`**: Handles all logic related to the shopping cart. This includes adding items to the cart, removing items, updating quantities, and clearing the cart. It also maintains the total number of items and the total amount in the cart.
- **`filterSlice.ts`**: Manages the state of product filters, such as the search term, selected category, price range, and sorting preference. This slice ensures that filter criteria are consistently applied across the application.

### Redux Persist

To ensure a seamless user experience, **Redux Persist** is integrated to save and rehydrate the Redux store. Specifically, the `cart` state is persisted to local storage. This means that if a user adds items to their cart and then closes the browser or navigates away, their cart contents will be restored when they return to the application, providing a consistent shopping experience.

### Typed Hooks

Custom typed hooks (`useAppDispatch` and `useAppSelector`) are provided to ensure type safety when interacting with the Redux store in React components, leveraging TypeScript to prevent common errors and improve developer experience.

## 🎨 UI Components

ShopHub leverages **shadcn/ui** components, built on top of Radix UI and styled with Tailwind CSS, to create a modern, accessible, and highly customizable user interface. This approach ensures design consistency and accelerates development.

Key UI components and their roles:

- **`ProductCard.tsx`**: Displays individual product information in a compact and visually appealing card format. It includes the product image, title, price, discount, rating, and an

Add to Cart button.

- **`ProductList.tsx`**: Renders a grid of `ProductCard` components, handling the display of products fetched from the Redux store based on current filters and search terms.
- **`Header.tsx`**: The main navigation bar at the top of the application, featuring the ShopHub logo, a search input, and the shopping cart icon with an item count badge.
- **`FilterSidebar.tsx`**: Provides filtering options for product categories, price range, and sorting. It dynamically updates the product list based on user selections.
- **`CartSidebar.tsx`**: A slide-out sidebar that displays the contents of the shopping cart, allowing users to review items, adjust quantities, and proceed to checkout.
- **`CheckoutForm.tsx`**: A form component for collecting user information during the checkout process, including shipping and payment details.
- **`Layout.tsx`**: The main layout component that wraps the entire application, providing a consistent structure including the header and potentially a footer.

Each component is designed to be reusable and modular, promoting a clean codebase and ease of maintenance.

## 📱 Responsive Design

ShopHub is built with a mobile-first approach, ensuring a seamless and optimal viewing experience across a wide range of devices, from mobile phones to large desktop monitors. This is achieved primarily through the use of **Tailwind CSS** and its utility-first classes, which make it easy to apply responsive styles directly in the markup.

Key aspects of the responsive design:

- **Fluid Layouts**: All major components, including product grids, filters, and cart, adapt their layout and sizing based on the viewport width.
- **Flexible Images**: Product images and other media are scaled appropriately to fit their containers, preventing overflow and maintaining visual integrity.
- **Conditional Rendering**: Certain UI elements, such as the filter sidebar, transform into mobile-friendly components (e.g., a modal or bottom sheet) on smaller screens to optimize usability.
- **Touch-Friendly Interactions**: Buttons, sliders, and other interactive elements are designed to be easily tappable on touch devices.

The application has been thoroughly tested on various screen sizes to ensure a consistent and enjoyable user experience regardless of the device used.

## ⚡ Performance Optimization

Performance is a critical aspect of any e-commerce application. ShopHub incorporates several optimization techniques to ensure a fast and smooth user experience:

- **Next.js Image Optimization**: Utilizes the built-in `next/image` component for automatic image optimization, including lazy loading, responsive sizing, and modern image formats (like WebP), which significantly reduces page load times.
- **Server-Side Rendering (SSR) / Static Site Generation (SSG)**: Next.js allows for pre-rendering pages, which improves initial load performance and SEO. While this project primarily uses client-side data fetching for dynamic content, the Next.js framework provides the foundation for easily implementing SSR/SSG where beneficial.
- **Code Splitting**: Next.js automatically splits JavaScript bundles, loading only the necessary code for each page, which reduces the initial download size.
- **Redux Persist Throttling**: Redux Persist is configured to throttle writes to local storage, preventing excessive writes and improving performance, especially during rapid state changes.
- **Efficient State Updates**: Redux Toolkit helps in writing efficient reducers that minimize unnecessary re-renders of React components.
- **CSS Purging with Tailwind CSS**: Tailwind CSS automatically purges unused CSS, resulting in a very small CSS bundle size in production builds.

These optimizations contribute to a highly performant application that delivers content quickly and efficiently to users.

## 🧪 Testing

The ShopHub application has undergone thorough testing to ensure all functionalities work as expected and to provide a robust user experience. Testing was conducted manually across various features and scenarios, including:

- **Product Display**: Verification that all products load correctly from the DummyJSON API, displaying accurate images, titles, prices, and other details.
- **Search Functionality**: Tested keyword search to ensure relevant products are returned and that the search results page updates dynamically.
- **Filtering System**: Comprehensive testing of category filters and price range sliders, ensuring that products are filtered accurately and that active filters are clearly indicated.
- **Sorting Options**: Verified that products are correctly sorted by name (A-Z), price (low to high, high to low), and rating.
- **Shopping Cart Management**: Tested adding products to the cart, incrementing/decrementing quantities, removing items, and clearing the cart. Ensured that cart totals (subtotal, tax, total) are calculated correctly.
- **Cart Persistence**: Confirmed that items in the cart persist across browser sessions due to Redux Persist integration.
- **Product Detail Pages**: Verified that clicking on a product navigates to its dedicated detail page, displaying all relevant information and allowing interaction (e.g., adding to cart from the detail page).
- **Responsive Design**: Tested the application on different screen sizes (desktop, tablet, mobile) to ensure layouts adapt correctly, elements are accessible, and functionality remains intact.
- **Navigation**: Ensured that all navigation links and buttons (e.g.,

`Back to Products` button, cart icon) function as expected.

- **Error Handling**: Observed application behavior when API calls fail or unexpected data is received, ensuring graceful degradation and informative error messages where applicable.

While automated testing (unit, integration, end-to-end) is not explicitly implemented in this initial version, the modular structure and use of Redux Toolkit facilitate easy integration of such tests in future development phases.

## 🚀 Deployment

This Next.js application can be easily deployed to various hosting platforms that support Node.js applications. Popular choices include:

- **Vercel**: The creators of Next.js, Vercel provides seamless deployment for Next.js applications with automatic scaling, CI/CD, and global CDN. Simply connect your Git repository, and Vercel handles the rest.
- **Netlify**: Another excellent platform for deploying static sites and Next.js applications. Netlify offers continuous deployment, serverless functions, and a global CDN.
- **Render**: A unified platform to build and run all your apps and websites with a free SSL, a global CDN, and automatic deploys from Git.
- **AWS Amplify**: Amazon Web Services (AWS) Amplify provides a complete solution for deploying full-stack web applications, including hosting, CI/CD, and backend services.

### Deployment Steps (General)

1. **Build the application**: Run `npm run build` to create an optimized production build.
2. **Choose a hosting provider**: Select a platform that best suits your needs.
3. **Connect your Git repository**: Most platforms offer direct integration with GitHub, GitLab, or Bitbucket.
4. **Configure build settings**: Set the build command to `npm run build` and the publish directory (usually `.next` or `out` for static exports).
5. **Deploy**: Trigger a deployment, either manually or automatically on every push to your main branch.

Refer to the documentation of your chosen hosting provider for specific deployment instructions.

## 🤝 Contributing

We welcome contributions to ShopHub! If you have suggestions for improvements, new features, or bug fixes, please follow these steps:

1. **Fork the repository.**
2. **Create a new branch** for your feature or bug fix: `git checkout -b feature/your-feature-name` or `bugfix/fix-bug-name`.
3. **Make your changes** and ensure they adhere to the project's coding style.
4. **Test your changes** thoroughly.
5. **Commit your changes** with a clear and concise message: `git commit -m "feat: Add new feature"` or `fix: Resolve bug in X`.
6. **Push your branch** to your forked repository: `git push origin feature/your-feature-name`.
7. **Open a Pull Request** to the `main` branch of the original repository, describing your changes in detail.

We appreciate your efforts to make ShopHub even better!

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
