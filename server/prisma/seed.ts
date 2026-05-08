import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clean existing data
  await prisma.task.deleteMany();
  await prisma.project.deleteMany();
  await prisma.user.deleteMany();

  // Create Admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@flowbit.com',
      password: adminPassword,
      role: 'ADMIN',
    },
  });

  // Create Member users
  const memberPassword = await bcrypt.hash('member123', 12);
  const member1 = await prisma.user.create({
    data: {
      name: 'Alice Johnson',
      email: 'alice@flowbit.com',
      password: memberPassword,
      role: 'MEMBER',
    },
  });

  const member2 = await prisma.user.create({
    data: {
      name: 'Bob Smith',
      email: 'bob@flowbit.com',
      password: memberPassword,
      role: 'MEMBER',
    },
  });

  const member3 = await prisma.user.create({
    data: {
      name: 'Charlie Davis',
      email: 'charlie@flowbit.com',
      password: memberPassword,
      role: 'MEMBER',
    },
  });

  // Create Projects
  const project1 = await prisma.project.create({
    data: {
      title: 'Website Redesign',
      description: 'Complete overhaul of the company website with modern UI/UX',
      createdById: admin.id,
    },
  });

  const project2 = await prisma.project.create({
    data: {
      title: 'Mobile App v2',
      description: 'Build version 2 of the mobile application with new features',
      createdById: admin.id,
    },
  });

  const project3 = await prisma.project.create({
    data: {
      title: 'API Integration',
      description: 'Integrate third-party APIs for payment and notifications',
      createdById: admin.id,
    },
  });

  // Create Tasks
  const now = new Date();
  const tasks = [
    { title: 'Design homepage mockup', description: 'Create wireframes and high-fidelity mockups', status: 'COMPLETED' as const, priority: 'HIGH' as const, dueDate: new Date(now.getTime() - 2 * 86400000), assignedToId: member1.id, projectId: project1.id },
    { title: 'Implement navigation bar', description: 'Build responsive navigation component', status: 'IN_PROGRESS' as const, priority: 'MEDIUM' as const, dueDate: new Date(now.getTime() + 3 * 86400000), assignedToId: member1.id, projectId: project1.id },
    { title: 'Set up CI/CD pipeline', description: 'Configure GitHub Actions for deployment', status: 'PENDING' as const, priority: 'HIGH' as const, dueDate: new Date(now.getTime() + 5 * 86400000), assignedToId: member2.id, projectId: project1.id },
    { title: 'Write unit tests', description: 'Add unit tests for core components', status: 'PENDING' as const, priority: 'MEDIUM' as const, dueDate: new Date(now.getTime() + 7 * 86400000), assignedToId: member2.id, projectId: project1.id },
    { title: 'Design app screens', description: 'Create mobile app screen designs', status: 'COMPLETED' as const, priority: 'HIGH' as const, dueDate: new Date(now.getTime() - 5 * 86400000), assignedToId: member1.id, projectId: project2.id },
    { title: 'Build auth flow', description: 'Implement login, register, and forgot password', status: 'IN_PROGRESS' as const, priority: 'URGENT' as const, dueDate: new Date(now.getTime() + 2 * 86400000), assignedToId: member3.id, projectId: project2.id },
    { title: 'Push notifications', description: 'Integrate Firebase push notifications', status: 'PENDING' as const, priority: 'MEDIUM' as const, dueDate: new Date(now.getTime() + 10 * 86400000), assignedToId: member3.id, projectId: project2.id },
    { title: 'Payment gateway setup', description: 'Integrate Stripe payment API', status: 'IN_PROGRESS' as const, priority: 'URGENT' as const, dueDate: new Date(now.getTime() + 1 * 86400000), assignedToId: member2.id, projectId: project3.id },
    { title: 'Email notifications', description: 'Set up SendGrid for transactional emails', status: 'PENDING' as const, priority: 'LOW' as const, dueDate: new Date(now.getTime() + 14 * 86400000), assignedToId: member1.id, projectId: project3.id },
    { title: 'API documentation', description: 'Write Swagger docs for all endpoints', status: 'COMPLETED' as const, priority: 'LOW' as const, dueDate: new Date(now.getTime() - 1 * 86400000), assignedToId: member3.id, projectId: project3.id },
  ];

  for (const task of tasks) {
    await prisma.task.create({ data: task });
  }

  console.log('✅ Seed complete!');
  console.log('');
  console.log('📧 Admin:  admin@flowbit.com / admin123');
  console.log('📧 Member: alice@flowbit.com / member123');
  console.log('📧 Member: bob@flowbit.com   / member123');
  console.log('📧 Member: charlie@flowbit.com / member123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
