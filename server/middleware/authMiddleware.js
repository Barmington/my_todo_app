const requireAuth = (req, res, next) => {
  console.log('Session cookie received:', Boolean(req.headers.cookie));
  console.log('Session available:', Boolean(req.session));
  console.log('Authenticated user ID:', req.session?.userId);

  if (!req.session?.userId) {
    return res.status(401).json({
      message: 'You must log in first',
    });
  }

  next();
};

export default requireAuth;
