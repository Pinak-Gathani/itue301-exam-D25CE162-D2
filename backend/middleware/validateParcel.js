
module.exports = (req, res, next) => {
  const { originHubId, destinationCity, weightKg, serviceType } = req.body;

  if (
    !originHubId ||
    !destinationCity?.trim() ||
    typeof weightKg !== 'number' ||
    !['standard', 'express'].includes(serviceType) ||
    weightKg < 0.1 ||
    weightKg > 30
  ) {
    return res.status(400).json({
      success: false,
      message: 'Invalid parcel details'
    });
  }

  next();
};
