import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

// Usuario mock 
const USER_MOCK = { username: 'admin', password: '1234' };

export const login = async (username, password) => {
  if (username !== USER_MOCK.username || password !== USER_MOCK.password) {
    return null;
  }

  const token = jwt.sign(
    { username },
    process.env.JWT_SECRET,
    { expiresIn: '1h' } // <- expira en 1 hora
  );

  return token;
};