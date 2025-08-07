import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';

const HomePage = () => {
  const titleRef = useRef(null);

  useEffect(() => {
    gsap.from(titleRef.current, {
      duration: 1,
      opacity: 0,
      y: -50,
      ease: 'bounce.out',
    });
  }, []);

  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [bmi, setBmi] = useState('');
  const [weightCategory, setWeightCategory] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const storedWeight = localStorage.getItem('weight');
    const storedHeight = localStorage.getItem('height');
    const storedBmi = localStorage.getItem('bmi');
    const storedWeightCategory = localStorage.getItem('weightCategory');

    if (storedWeight && storedHeight && storedBmi && storedWeightCategory) {
      setWeight(storedWeight);
      setHeight(storedHeight);
      setBmi(storedBmi);
      setWeightCategory(storedWeightCategory);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('weight', weight);
    localStorage.setItem('height', height);
    localStorage.setItem('bmi', bmi);
    localStorage.setItem('weightCategory', weightCategory);
  }, [weight, height, bmi, weightCategory]);

  const calculateBMI = () => {
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);

    if (isNaN(weightNum) || isNaN(heightNum)) {
      setBmi('Invalid input');
      setWeightCategory('');
      return;
    }

    if (weightNum < 0 || heightNum < 0) {
      setErrorMessage('Weight and height cannot be negative');
      return;
    }

    const heightInMeters = heightNum / 100;
    const bmiValue = weightNum / (heightInMeters * heightInMeters);

    let category = '';
    if (bmiValue < 18.5) {
      category = 'Underweight';
    } else if (bmiValue >= 18.5 && bmiValue < 25) {
      category = 'Normal weight';
    } else if (bmiValue >= 25 && bmiValue < 30) {
      category = 'Overweight';
    } else {
      category = 'Obese';
    }

    setBmi(bmiValue.toFixed(2));
    setWeightCategory(category);
    setErrorMessage('');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 space-y-6 bg-white rounded-xl shadow-lg"
      >
        <h2 ref={titleRef} className="text-4xl font-bold text-center text-gray-800">BMI Calculator</h2>
        <div className="space-y-4">
          <motion.input
            whileFocus={{ scale: 1.05 }}
            type="number"
            placeholder="Weight (kg)"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
          <motion.input
            whileFocus={{ scale: 1.05 }}
            type="number"
            placeholder="Height (cm)"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full px-4 py-3 font-semibold text-white bg-blue-500 rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
            onClick={calculateBMI}
          >
            Calculate
          </motion.button>
        </div>
        {errorMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4 text-red-700 bg-red-100 border-l-4 border-red-500"
          >
            {errorMessage}
          </motion.div>
        )}
        {bmi && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 mt-6 bg-gray-50 rounded-lg"
          >
            <h3 className="text-2xl font-bold text-center text-gray-800">Your BMI: {bmi}</h3>
            <p className="text-lg text-center text-gray-600">Weight Category: {weightCategory}</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default HomePage;
