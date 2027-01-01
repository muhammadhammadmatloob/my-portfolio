import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { env } from '../config/env.js';
import { User } from '../models/index.js';

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

export async function login(req, res) {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: 'Enter a valid email and password.' });

  const user = await User.findOne({ email: parsed.data.email.toLowerCase() }).select('+passwordHash');
  const valid = user && (await bcrypt.compare(parsed.data.password, user.passwordHash));
  if (!valid) return res.status(401).json({ message: 'Invalid email or password.' });

  const token = jwt.sign({ sub: user._id.toString(), role: user.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn
  });

  return res.json({
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
  });
}

export function me(req, res) {
  res.json({
    user: { id: req.user._id, name: req.user.name, email: req.user.email, role: req.user.role }
  });
}
