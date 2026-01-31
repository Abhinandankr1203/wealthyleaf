import type { Request, Response } from 'express';
import { platformUsers } from '../data.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const SECRET_KEY = 'your-secret-key'; // In a real app, use an environment variable

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  joinDate: string;
  password?: string; // Make password optional for client-facing user object
}

export const login = (req: Request, res: Response) => {
  const { email, password, role } = req.body;
  const user = platformUsers.find(u => u.email === email && u.role === role);

  if (user && user.password && bcrypt.compareSync(password, user.password)) {
    const userResponse: User = { id: user.id, name: user.name, email: user.email, role: user.role, joinDate: user.joinDate };
    const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
    res.json({ message: 'Login successful', user: userResponse, token });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
};

export const register = (req: Request, res: Response) => {
  const { name, email, password, role } = req.body;

  if (platformUsers.find(u => u.email === email)) {
    return res.status(400).json({ message: 'User already exists' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  const newUser: User = {
    id: platformUsers.length + 1,
    name,
    email,
    password: hashedPassword,
    role: role || 'investor', // Default to 'investor' if no role is provided
    joinDate: (new Date().toISOString().split('T')[0] || ''),
  };

  platformUsers.push(newUser);

  res.status(201).json({ message: 'User registered successfully' });
};
