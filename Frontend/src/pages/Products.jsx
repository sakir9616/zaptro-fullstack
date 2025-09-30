
import React from 'react';
import { motion } from 'framer-motion';
import { pageVariants, pageTransition } from '../animations/variants';
import img1 from '../sakir/s1.webp';
import img2 from '../sakir/s2.jpg';
import img3 from '../sakir/s3.jpg';
import img4 from '../sakir/s6.jpg';
import img5 from '../sakir/s4.jpg';
import img6 from '../sakir/s7.jpg';

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: '₹2999',
    image: img1, // ✅ Correct
  },
   {
    id: 1,
    name: 'Wireless Headphones',
    price: '₹2999',
    image: img6, // ✅ Correct
  },
   {
    id: 1,
    name: 'Wireless Headphones',
    price: '₹2999',
    image: img5, // ✅ Correct
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: '₹4999',
    image: img2,
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: '₹1999',
    image: img3,
  },
  {
    id: 4,
    name: 'Gaming Mouse',
    price: '₹1499',
    image: img4, // Typo was '1mg4' earlier
  },
   {
    id: 1,
    name: 'Wireless Headphones',
    price: '₹2999',
    image: img1, // ✅ Correct
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: '₹4999',
    image: img2,
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: '₹1999',
    image: img3,
  },
   {
    id: 1,
    name: 'Wireless Headphones',
    price: '₹2999',
    image: img6, // ✅ Correct
  },
   {
    id: 1,
    name: 'Wireless Headphones',
    price: '₹2999',
    image: img5, // ✅ Correct
  },
  {
    id: 4,
    name: 'Gaming Mouse',
    price: '₹1499',
    image: img4, // Typo was '1mg4' earlier
  },
   {
    id: 1,
    name: 'Wireless Headphones',
    price: '₹2999',
    image: img1, // ✅ Correct
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: '₹4999',
    image: img2,
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: '₹1999',
    image: img3,
  },
  {
    id: 4,
    name: 'Gaming Mouse',
    price: '₹1499',
    image: img4, // Typo was '1mg4' earlier
  },
   {
    id: 1,
    name: 'Wireless Headphones',
    price: '₹2999',
    image: img1, // ✅ Correct
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: '₹4999',
    image: img2,
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: '₹1999',
    image: img3,
  },
  {
    id: 4,
    name: 'Gaming Mouse',
    price: '₹1499',
    image: img4, // Typo was '1mg4' earlier
  },
   {
    id: 1,
    name: 'Wireless Headphones',
    price: '₹2999',
    image: img1, // ✅ Correct
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: '₹4999',
    image: img2,
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: '₹1999',
    image: img3,
  },
  {
    id: 4,
    name: 'Gaming Mouse',
    price: '₹1499',
    image: img4, // Typo was '1mg4' earlier
  },
   {
    id: 1,
    name: 'Wireless Headphones',
    price: '₹2999',
    image: img1, // ✅ Correct
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: '₹4999',
    image: img2,
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: '₹1999',
    image: img3,
  },
  {
    id: 4,
    name: 'Gaming Mouse',
    price: '₹1499',
    image: img4, // Typo was '1mg4' earlier
  },
   {
    id: 1,
    name: 'Wireless Headphones',
    price: '₹2999',
    image: img1, // ✅ Correct
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: '₹4999',
    image: img2,
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: '₹1999',
    image: img3,
  },
  {
    id: 4,
    name: 'Gaming Mouse',
    price: '₹1499',
    image: img4, // Typo was '1mg4' earlier
  },
   {
    id: 1,
    name: 'Wireless Headphones',
    price: '₹2999',
    image: img1, // ✅ Correct
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: '₹4999',
    image: img2,
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: '₹1999',
    image: img3,
  },
  {
    id: 4,
    name: 'Gaming Mouse',
    price: '₹1499',
    image: img4, // Typo was '1mg4' earlier
  },

   {
    id: 1,
    name: 'Wireless Headphones',
    price: '₹2999',
    image: img1, // ✅ Correct
  },
  {
    id: 2,
    name: 'Smart Watch',
    price: '₹4999',
    image: img2,
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: '₹1999',
    image: img3,
  },
  {
    id: 4,
    name: 'Gaming Mouse',
    price: '₹1499',
    image: img4, // Typo was '1mg4' earlier
  },
];

const Products = () => {
  return (
    <motion.div
      className="container mx-auto px-4 py-10"
      variants={pageVariants}
      initial="initial"
      animate="in"
      exit="out"
      transition={pageTransition}
    >
      <h2 className="text-3xl font-bold mb-8 text-center">Our Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-40 object-cover rounded-md mb-4"
            />
            <h3 className="text-xl font-semibold">{product.name}</h3>
            <p className="text-gray-600 mb-2">{product.price}</p>
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default Products;
