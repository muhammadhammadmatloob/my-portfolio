export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  console.error(error);
  if (error?.code === 11000) {
    return res.status(409).json({ message: 'A record with that unique value already exists.' });
  }
  if (error?.name === 'ValidationError') {
    return res.status(400).json({ message: Object.values(error.errors)[0]?.message || 'Validation failed.' });
  }
  if (error?.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid record id.' });
  }
  return res.status(error.status || 500).json({
    message: error.status ? error.message : 'Something went wrong on the server.'
  });
}

export const asyncHandler = (handler) => (req, res, next) =>
  Promise.resolve(handler(req, res, next)).catch(next);
