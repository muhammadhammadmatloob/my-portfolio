import { z } from 'zod';
import {
  BlogPost,
  Education,
  Experience,
  Message,
  Project,
  Service,
  SiteContent,
  Skill,
  VisitorEvent
} from '../models/index.js';
import { fallbackContent } from '../data/seedData.js';

function groupSkills(skills) {
  const groups = new Map();
  skills.forEach((skill) => {
    if (!groups.has(skill.category)) groups.set(skill.category, []);
    groups.get(skill.category).push(skill.name);
  });
  return [...groups.entries()].map(([category, names]) => ({ category, skills: names }));
}

export async function getPortfolio(req, res) {
  const [profile, skills, projects, experience, education, services, blogPosts] = await Promise.all([
    SiteContent.findOne({ key: 'profile' }).lean(),
    Skill.find().sort({ category: 1, order: 1, name: 1 }).lean(),
    Project.find().sort({ featured: -1, order: 1, createdAt: -1 }).lean(),
    Experience.find().sort({ order: 1 }).lean(),
    Education.find().sort({ order: 1 }).lean(),
    Service.find().sort({ order: 1 }).lean(),
    BlogPost.find({ published: true }).sort({ publishedAt: -1, createdAt: -1 }).limit(6).lean()
  ]);

  res.json({
    profile: profile || fallbackContent.profile,
    skillGroups: skills.length ? groupSkills(skills) : fallbackContent.skillGroups,
    projects: projects.length ? projects : fallbackContent.projects,
    experience: experience.length ? experience : fallbackContent.experience,
    education: education.length ? education : fallbackContent.education,
    services: services.length ? services : fallbackContent.services,
    blogPosts
  });
}

const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(160),
  subject: z.string().trim().min(2).max(180),
  message: z.string().trim().min(5).max(4000),
  website: z.string().optional().default('')
});

export async function createMessage(req, res) {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ message: 'Please complete the form with valid details.' });
  }
  // Honeypot: real visitors never fill the hidden website field.
  if (parsed.data.website) return res.status(201).json({ message: 'Message received.' });

  const { website, ...message } = parsed.data;
  await Message.create(message);
  return res.status(201).json({ message: 'Message received.' });
}

const visitSchema = z.object({
  path: z.string().max(300).optional().default('/'),
  referrer: z.string().max(500).optional().default('')
});

export async function trackVisit(req, res) {
  const parsed = visitSchema.safeParse(req.body || {});
  if (parsed.success) {
    await VisitorEvent.create({ ...parsed.data, userAgent: req.headers['user-agent'] || '' });
  }
  res.status(202).json({ ok: true });
}
