import { platformUsers } from '../data.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
const SECRET_KEY = 'your-secret-key'; // In a real app, use an environment variable
export const login = (req, res) => {
    const { email, password, role } = req.body;
    const user = platformUsers.find(u => u.email === email && u.role === role);
    if (user && user.password && bcrypt.compareSync(password, user.password)) {
        const userResponse = { id: user.id, name: user.name, email: user.email, role: user.role, joinDate: user.joinDate };
        const token = jwt.sign({ id: user.id, role: user.role }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ message: 'Login successful', user: userResponse, token });
    }
    else {
        res.status(401).json({ message: 'Invalid credentials' });
    }
};
export const register = (req, res) => {
    const { name, email, password, role } = req.body;
    if (platformUsers.find(u => u.email === email)) {
        return res.status(400).json({ message: 'User already exists' });
    }
    const hashedPassword = bcrypt.hashSync(password, 10);
    const newUser = {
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
