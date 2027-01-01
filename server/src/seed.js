import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';
import {
  Education,
  Experience,
  Project,
  Service,
  SiteContent,
  Skill,
  User
} from './models/index.js';
import { education, experience, profile, projects, services, skillGroups } from './data/seedData.js';

if (!env.adminEmail || !env.adminPassword) {
  console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD in server/.env before running the seed.');
  process.exit(1);
}
if (env.adminPassword.length < 10) {
  console.error('ADMIN_PASSWORD must be at least 10 characters.');
  process.exit(1);
}

await connectDatabase();

const passwordHash = await bcrypt.hash(env.adminPassword, 12);
await User.findOneAndUpdate(
  { email: env.adminEmail.toLowerCase() },
  { $set: { name: env.adminName, passwordHash, role: 'admin' } },
  { upsert: true, new: true }
);

await SiteContent.findOneAndUpdate(
  { key: 'profile' },
  { $set: { ...profile, key: 'profile' } },
  { upsert: true, new: true }
);

const skills = skillGroups.flatMap((group) =>
  group.skills.map((name, order) => ({ name, category: group.category, order }))
);
await Promise.all([
  Skill.deleteMany({}),
  Project.deleteMany({}),
  Experience.deleteMany({}),
  Education.deleteMany({}),
  Service.deleteMany({})
]);
await Promise.all([
  Skill.insertMany(skills),
  Project.insertMany(projects.map(({ id, ...project }, order) => ({ ...project, order }))),
  Experience.insertMany(experience.map((item, order) => ({ ...item, order }))),
  Education.insertMany(education.map((item, order) => ({ ...item, order }))),
  Service.insertMany(services.map((item, order) => ({ ...item, order })))
]);

console.log('Hammad seed complete: admin account and verified CV content are ready.');
await mongoose.disconnect();
