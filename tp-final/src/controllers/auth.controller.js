import * as authService from '../services/auth.service.js';

export const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Usuario y contraseña son requeridos' });
    }

    const token = await authService.login(username, password);

    if (!token) {
      return res.status(401).json({ message: 'Credenciales inválidas' });
    }

    res.status(200).json({ token });
  } catch (error) {
    next(error);
  }
};