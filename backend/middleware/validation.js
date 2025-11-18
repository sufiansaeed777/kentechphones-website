const validateBookingData = (req, res, next) => {
  const { bookingData, cartItems, totalPrice } = req.body;
  
  if (!bookingData || !cartItems || typeof totalPrice !== 'number') {
    return res.status(400).json({ error: 'Invalid booking data' });
  }

  // Validate cart items
  if (!Array.isArray(cartItems) || cartItems.some(item => 
    typeof item.cost !== 'number' || !item.name
  )) {
    return res.status(400).json({ error: 'Invalid cart items' });
  }

  next();
};

module.exports = { validateBookingData };