import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import logo from '../LOGO2.png';

const Loader = () => {
  useEffect(() => {
    // No need for video handling since we're using an image
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
      <motion.img
        src={logo}
        alt="Loading Logo"
        className="h-2/4 w-2/4 object-contain"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          duration: 1,
          ease: "easeInOut",
          repeat: Infinity,
          repeatType: "reverse",
        }}
      />
    </div>
  );
};

export default Loader;
