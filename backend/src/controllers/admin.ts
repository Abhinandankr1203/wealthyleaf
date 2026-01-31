import type { Request, Response } from 'express';
import { adminMetrics, platformUsers } from '../data.js';

export const getAdminDashboard = (req: Request, res: Response) => {
  res.json(adminMetrics);
};

export const getPlatformUsers = (req: Request, res: Response) => {
  res.json(platformUsers);
};

export const deleteUser = (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    return res.status(400).json({ message: 'User ID is required' });
  }
  const index = platformUsers.findIndex((user) => user.id === parseInt(id, 10));
  if (index !== -1) {
    platformUsers.splice(index, 1);
    res.status(204).send();
  } else {
    res.status(404).json({ message: 'User not found' });
  }
};
