
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Card = ({ show, onClose, cardItems }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed top-0 right-0 w-80 h-full bg-white shadow-lg z-50 p-6 flex flex-col"
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        >
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold">Your Cart</h2>
            <button onClick={onClose} className="text-red-600 text-2xl font-bold hover:text-red-800">
              &times;
            </button>
          </div>

          {cardItems.length === 0 ? (
            <p className="text-gray-500">Your cart is empty.</p>
          ) : (
            <ul className="flex-grow overflow-y-auto space-y-4 pr-2">
              {cardItems.map((item, index) => (
                <li key={index} className="flex items-center gap-4 border-b pb-2">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded object-cover"
                  />
                  <div>
                    <h3 className="font-semibold">{item.name}</h3>
                    <p className="text-gray-600">{item.price}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Card;

