import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const StatsPage = () => {
  const [bmi, setBmi] = useState('');
  const [weightCategory, setWeightCategory] = useState('');

  useEffect(() => {
    const storedBmi = localStorage.getItem('bmi');
    const storedWeightCategory = localStorage.getItem('weightCategory');

    if (storedBmi && storedWeightCategory) {
      setBmi(storedBmi);
      setWeightCategory(storedWeightCategory);
    }
  }, []);

  const handleShare = () => {
    const stats = `My BMI is ${bmi} and I'm in the ${weightCategory} category.`;
    navigator.clipboard.writeText(stats);
    alert('Stats copied to clipboard!');
  };

  const handleClear = () => {
    localStorage.removeItem('bmi');
    localStorage.removeItem('weightCategory');
    localStorage.removeItem('weight');
    localStorage.removeItem('height');
    setBmi('');
    setWeightCategory('');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg"
      >
        <h2 className="text-4xl font-bold text-center text-gray-800">Your Stats</h2>
        {bmi ? (
          <div className="p-6 mt-6 bg-gray-50 rounded-lg">
            <h3 className="text-2xl font-bold text-center text-gray-800">Your BMI: {bmi}</h3>
            <p className="text-lg text-center text-gray-600">Weight Category: {weightCategory}</p>
            <div className="flex justify-center space-x-4 mt-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 font-semibold text-white bg-blue-500 rounded-lg hover:bg-blue-600"
                onClick={handleShare}
              >
                Share
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 font-semibold text-white bg-red-500 rounded-lg hover:bg-red-600"
                onClick={handleClear}
              >
                Clear
              </motion.button>
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-600">No stats to display. Go to the home page to calculate your BMI.</p>
        )}
      </motion.div>
    </div>
  );
};

export default StatsPage;
