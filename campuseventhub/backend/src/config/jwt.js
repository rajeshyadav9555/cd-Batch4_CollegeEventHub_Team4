const DEFAULT_DEV_SECRET = 'change_this_secret';
const EXAMPLE_SECRET = 'your_super_secret_jwt_key_change_this_in_production';

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET?.trim();
  if (
    process.env.NODE_ENV === 'production' &&
    (!secret || secret === DEFAULT_DEV_SECRET || secret === EXAMPLE_SECRET)
  ) {
    throw new Error('Set JWT_SECRET to a unique production secret');
  }

  return secret || DEFAULT_DEV_SECRET;
};

module.exports = getJwtSecret;
