
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import img1 from '../sakir/s1.webp';
import img2 from '../sakir/s2.jpg';
import img3 from '../sakir/s3.jpg';
import img4 from '../sakir/s6.jpg';
import img5 from '../sakir/s4.jpg';
import img6 from '../sakir/s7.jpg';
import SliderCart from '../Components/SliderCart';
import Card from './Card';

const productsData = [
  { id: 1, name: 'Wireless Headphones', price: '₹2999', image: img1 },
  { id: 2, name: 'Smart Watch', price: '₹4999', image: img2 },
  { id: 3, name: 'Bluetooth Speaker', price: '₹1999', image: img3 },
  { id: 4, name: 'Gaming Mouse', price: '₹1499', image: img4 },  // fixed typo here
  { id: 5, name: 'Noise Cancelling Headphones', price: '₹3499', image: img5 },
  { id: 6, name: 'Bass Boosted Headphones', price: '₹2899', image: img6 },
    { id: 1, name: 'Wireless Headphones', price: '₹2999', image: img1 },
  { id: 2, name: 'Smart Watch', price: '₹4999', image: img2 },
  { id: 3, name: 'Bluetooth Speaker', price: '₹1999', image: img3 },
  { id: 4, name: 'Gaming Mouse', price: '₹1499', image: img4 },  // fixed typo here
  { id: 5, name: 'Noise Cancelling Headphones', price: '₹3499', image: img5 },
  { id: 6, name: 'Bass Boosted Headphones', price: '₹2899', image: img6 },
    { id: 1, name: 'Wireless Headphones', price: '₹2999', image: img1 },
  { id: 2, name: 'Smart Watch', price: '₹4999', image: img2 },
  { id: 3, name: 'Bluetooth Speaker', price: '₹1999', image: img3 },
  { id: 4, name: 'Gaming Mouse', price: '₹1499', image: img4 },  // fixed typo here
  { id: 5, name: 'Noise Cancelling Headphones', price: '₹3499', image: img5 },
  { id: 6, name: 'Bass Boosted Headphones', price: '₹2899', image: img6 },
    { id: 1, name: 'Wireless Headphones', price: '₹2999', image: img1 },
  { id: 2, name: 'Smart Watch', price: '₹4999', image: img2 },
  { id: 3, name: 'Bluetooth Speaker', price: '₹1999', image: img3 },
  { id: 4, name: 'Gaming Mouse', price: '₹1499', image: img4 },  // fixed typo here
  { id: 5, name: 'Noise Cancelling Headphones', price: '₹3499', image: img5 },
  { id: 6, name: 'Bass Boosted Headphones', price: '₹2899', image: img6 },
    { id: 1, name: 'Wireless Headphones', price: '₹2999', image: img1 },
  { id: 2, name: 'Smart Watch', price: '₹4999', image: img2 },
  { id: 3, name: 'Bluetooth Speaker', price: '₹1999', image: img3 },
  { id: 4, name: 'Gaming Mouse', price: '₹1499', image: img4 },  // fixed typo here
  { id: 5, name: 'Noise Cancelling Headphones', price: '₹3499', image: img5 },
  { id: 6, name: 'Bass Boosted Headphones', price: '₹2899', image: img6 },
    { id: 1, name: 'Wireless Headphones', price: '₹2999', image: img1 },
  { id: 2, name: 'Smart Watch', price: '₹4999', image: img2 },
  { id: 3, name: 'Bluetooth Speaker', price: '₹1999', image: img3 },
  { id: 4, name: 'Gaming Mouse', price: '₹1499', image: img4 },  // fixed typo here
  { id: 5, name: 'Noise Cancelling Headphones', price: '₹3499', image: img5 },
  { id: 6, name: 'Bass Boosted Headphones', price: '₹2899', image: img6 },
    { id: 1, name: 'Wireless Headphones', price: '₹2999', image: img1 },
  { id: 2, name: 'Smart Watch', price: '₹4999', image: img2 },
  { id: 3, name: 'Bluetooth Speaker', price: '₹1999', image: img3 },
  { id: 4, name: 'Gaming Mouse', price: '₹1499', image: img4 },  // fixed typo here
  { id: 5, name: 'Noise Cancelling Headphones', price: '₹3499', image: img5 },
  { id: 6, name: 'Bass Boosted Headphones', price: '₹2899', image: img6 },
    { id: 1, name: 'Wireless Headphones', price: '₹2999', image: img1 },
  { id: 2, name: 'Smart Watch', price: '₹4999', image: img2 },
  { id: 3, name: 'Bluetooth Speaker', price: '₹1999', image: img3 },
  { id: 4, name: 'Gaming Mouse', price: '₹1499', image: img4 },  // fixed typo here
  { id: 5, name: 'Noise Cancelling Headphones', price: '₹3499', image: img5 },
  { id: 6, name: 'Bass Boosted Headphones', price: '₹2899', image: img6 },
    { id: 1, name: 'Wireless Headphones', price: '₹2999', image: img1 },
  { id: 2, name: 'Smart Watch', price: '₹4999', image: img2 },
  { id: 3, name: 'Bluetooth Speaker', price: '₹1999', image: img3 },
  { id: 4, name: 'Gaming Mouse', price: '₹1499', image: img4 },  // fixed typo here
  { id: 5, name: 'Noise Cancelling Headphones', price: '₹3499', image: img5 },
  { id: 6, name: 'Bass Boosted Headphones', price: '₹2899', image: img6 },
];

const Products = () => {
  const [cardItems, setCardItems] = useState([]);
  const [showCard, setShowCard] = useState(false);

  const handleAddToCard = (product) => {
    setCardItems((prev) => [...prev, product]);
    setShowCard(true);
  };

  const handleBuyNow = (product) => {
    alert(`Buying: ${product.name}`);
  };

  return (
    <>
      <SliderCart />

      {/* Cart Drawer */}
      <Card show={showCard} onClose={() => setShowCard(false)} cardItems={cardItems} />

      <motion.section
        className="py-20 px-6 text-center bg-gradient-to-b from-black via-gray-800 to-black min-h-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-10 text-blue-500">Our Products</h2>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">
          {productsData.map((product) => (
            <div
              key={product.id}
              className="p-6 bg-white shadow-lg rounded-lg hover:scale-105 transition-transform duration-300 cursor-pointer"
              onClick={() => handleAddToCard(product)}  // click on whole card adds product to cart + opens drawer
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-48 w-full object-cover rounded-md mb-4"
              />
              <h3 className="text-xl font-semibold text-gray-800">{product.name}</h3>
              <p className="text-gray-600 text-lg mb-4">{product.price}</p>

              <div
                onClick={(e) => e.stopPropagation()} // prevent bubbling to card click
                className="flex justify-center gap-4"
              >
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition duration-200"
                  onClick={() => handleBuyNow(product)}
                >
                  Buy Now
                </button>

                <button
                  className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition duration-200"
                  onClick={() => handleAddToCard(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </motion.section>
    </>
  );
};

export default Products;
