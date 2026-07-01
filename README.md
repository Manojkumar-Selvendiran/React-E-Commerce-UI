# 🛒 React E-Commerce UI

A simple responsive e-commerce UI built with React. Products are rendered dynamically using `.map()` and reusable components.

## 🎯 Features

- Dynamic product rendering using `.map()`
- Reusable components (Header, Banner, ProductCard)
- Add to Cart / Remove from Cart functionality
- Cart counter in header
- Fully responsive design (Desktop, Tablet, Mobile)
- Clean and simple UI

## 🧩 Components

Header → Shows logo, navigation links, and cart count  
Banner → Displays promotional image  
ProductCard → Shows product image, name, price, and cart button

## 📁 Project Structure
```
src/
├── components/
│ ├── Header.jsx
│ ├── Banner.jsx
│ ├── ProductCard.jsx
├── data/
│ └── productsData.js
├── App.jsx
├── App.css
```
## ⚙️ Technologies Used

- React JS
- JavaScript (ES6)
- CSS
- Flexbox
- Media Queries

## 📱 Responsive Design

This project works on Desktop, Tablet, and Mobile devices.

## 🚀 How to Run

npm install  
npm start

## 📌 Notes

- Products are stored in a separate data file
- No hardcoded product UI
- All products rendered using `.map()`
- Cart count updates dynamically
- Fully component-based structure
