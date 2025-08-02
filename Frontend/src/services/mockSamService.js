// This file simulates a backend API call to the SAM model.

// Some pre-defined mask shapes (polygons)
const MOCK_MASKS = [
  // A square-like shape
  [
    { x: 100, y: 100 },
    { x: 250, y: 120 },
    { x: 260, y: 260 },
    { x: 110, y: 240 },
  ],
  // A triangle shape
  [
    { x: 300, y: 200 },
    { x: 350, y: 350 },
    { x: 250, y: 300 },
  ],
  // A roof-like shape
  [
    { x: 100, y: 100 },
    { x: 270, y: 100 },
    { x: 185, y: 20 },
  ],
];

// A function that returns a random mask
const getRandomMask = () => {
  return MOCK_MASKS[Math.floor(Math.random() * MOCK_MASKS.length)];
};

export const getMaskForPoint = async (point) => {
  console.log(`Fetching mock mask for point:`, point);
  
  // Simulate network delay
  return new Promise(resolve => {
    setTimeout(() => {
      const maskData = getRandomMask();
      console.log('Received mock mask data:', maskData);
      resolve(maskData);
    }, 200); // 200ms delay
  });
};