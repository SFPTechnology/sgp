import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Clear existing data
  await prisma.session.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.exportHistory.deleteMany();
  await prisma.artifact.deleteMany();
  await prisma.answer.deleteMany();
  await prisma.questionOption.deleteMany();
  await prisma.question.deleteMany();
  await prisma.phase.deleteMany();
  await prisma.projectMetadata.deleteMany();
  await prisma.apiCredit.deleteMany();
  await prisma.project.deleteMany();
  await prisma.user.deleteMany();

  // Create test user
  const hashedPassword = await bcrypt.hash('password123', 10);
  const user = await prisma.user.create({
    data: {
      email: 'test@example.com',
      password: hashedPassword,
      name: 'Test User',
    },
  });

  console.log('✅ Test user created:', user.email);

  // Create test project
  const project = await prisma.project.create({
    data: {
      userId: user.id,
      name: 'Test Project',
      description: 'This is a test project',
      objective: 'To test the SGP system',
      status: 'SETUP',
      metadata: {
        create: {
          what: 'Build a project management system',
          why: 'To improve team productivity',
          where_location: 'Remote',
          who_stakeholders: ['CEO', 'CTO'],
          how_approach: 'Agile development',
          how_much_budget: 100000,
        },
      },
    },
    include: {
      metadata: true,
    },
  });

  console.log('✅ Test project created:', project.id);

  // Create SCOPE phase
  const scopePhase = await prisma.phase.create({
    data: {
      projectId: project.id,
      phaseType: 'SCOPE',
      status: 'PENDING',
    },
  });

  console.log('✅ SCOPE phase created');

  // Create sample questions for SCOPE phase
  const question1 = await prisma.question.create({
    data: {
      projectId: project.id,
      phaseId: scopePhase.id,
      questionType: 'TEXT',
      category: 'requirements',
      text: 'What are the main requirements for this project?',
      order: 1,
    },
  });

  console.log('✅ Question 1 created');

  // Create an answer
  await prisma.answer.create({
    data: {
      projectId: project.id,
      questionId: question1.id,
      answerText: 'The main requirement is to implement a project management system',
      source: 'USER',
    },
  });

  console.log('✅ Sample answer created');

  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
