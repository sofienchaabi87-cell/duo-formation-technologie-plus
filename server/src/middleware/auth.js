import jwt from 'jsonwebtoken';

const getJwtSecret = () => process.env.JWT_SECRET || 'dev-duo-formation-secret-change-me';

export const signAdminToken = (user) =>
  jwt.sign(
    {
      sub: user.id,
      email: user.email,
      role: user.role,
      name: user.full_name,
    },
    getJwtSecret(),
    { expiresIn: '12h' }
  );

export const requireAdminAuth = (req, res, next) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token) {
    return res.status(401).json({ error: 'Authentification administrateur requise.' });
  }

  try {
    const payload = jwt.verify(token, getJwtSecret());
    req.adminUser = payload;
    return next();
  } catch {
    return res.status(401).json({ error: 'Session expirée ou jeton invalide.' });
  }
};
