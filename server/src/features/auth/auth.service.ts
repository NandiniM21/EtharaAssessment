import bcrypt from 'bcryptjs';
import prisma from '../../config/prisma';
import { generateToken } from '../../utils/jwt';

export const registerUser = async (name: string, email: string, password: string, role: 'ADMIN' | 'MEMBER' = 'MEMBER') => {
  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) {
    throw Object.assign(new Error('User with this email already exists.'), { name: 'ValidationError' });
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword, role },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });

  const token = generateToken(user.id);

  return { user, token };
};

export const loginUser = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    throw Object.assign(new Error('Invalid email or password.'), { name: 'ValidationError' });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw Object.assign(new Error('Invalid email or password.'), { name: 'ValidationError' });
  }

  const token = generateToken(user.id);

  return {
    user: { id: user.id, name: user.name, email: user.email, role: user.role, createdAt: user.createdAt },
    token,
  };
};

export const getCurrentUser = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });

  if (!user) {
    throw Object.assign(new Error('User not found.'), { name: 'ValidationError' });
  }

  return user;
};
