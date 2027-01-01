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

const stringArray = z.array(z.string().trim()).default([]);
const optionalUrl = z.string().trim().max(1000).default('');

const schemas = {
  projects: z.object({
    title: z.string().trim().min(2),
    category: z.string().trim().min(2),
    institution: z.string().trim().default(''),
    description: z.string().trim().min(10),
    technologies: stringArray,
    imageUrl: optionalUrl,
    liveUrl: optionalUrl,
    githubUrl: optionalUrl,
    featured: z.boolean().default(false),
    order: z.number().int().default(0)
  }),
  skills: z.object({
    name: z.string().trim().min(1),
    category: z.string().trim().min(2),
    order: z.number().int().default(0)
  }),
  experience: z.object({
    title: z.string().trim().min(2),
    company: z.string().trim().min(2),
    location: z.string().trim().default(''),
    duration: z.string().trim().min(2),
    responsibilities: stringArray,
    order: z.number().int().default(0)
  }),
  education: z.object({
    degree: z.string().trim().min(2),
    institution: z.string().trim().min(2),
    duration: z.string().trim().min(2),
    result: z.string().trim().default(''),
    order: z.number().int().default(0)
  }),
  services: z.object({
    title: z.string().trim().min(2),
    description: z.string().trim().min(10),
    order: z.number().int().default(0)
  }),
  blog: z.object({
    title: z.string().trim().min(2),
    slug: z.string().trim().min(2).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use a lowercase hyphenated slug.'),
    excerpt: z.string().trim().default(''),
    content: z.string().trim().default(''),
    tags: stringArray,
    published: z.boolean().default(false)
  }),
  messages: z.object({ isRead: z.boolean() }),
  content: z.object({
    name: z.string().trim().min(2),
    title: z.string().trim().min(2),
    availability: z.string().trim().default(''),
    heroDescription: z.string().trim().default(''),
    about: z.string().trim().default(''),
    location: z.string().trim().default(''),
    email: z.string().trim().email(),
    phone: z.string().trim().default(''),
    linkedin: optionalUrl,
    github: optionalUrl,
    facebook: optionalUrl,
    youtube: optionalUrl,
    interests: stringArray
  })
};

const models = {
  projects: Project,
  skills: Skill,
  experience: Experience,
  education: Education,
  services: Service,
  blog: BlogPost,
  messages: Message
};

function parse(resource, body) {
  const result = schemas[resource].safeParse(body);
  if (!result.success) {
    const error = new Error(result.error.issues[0]?.message || 'Invalid data.');
    error.status = 400;
    throw error;
  }
  return result.data;
}

export async function getStats(req, res) {
  const [projects, skills, blogPosts, messages, unreadMessages, visitors] = await Promise.all([
    Project.countDocuments(),
    Skill.countDocuments(),
    BlogPost.countDocuments(),
    Message.countDocuments(),
    Message.countDocuments({ isRead: false }),
    VisitorEvent.countDocuments()
  ]);
  res.json({ stats: { projects, skills, blogPosts, messages, unreadMessages, visitors } });
}

export async function listResource(req, res) {
  const { resource } = req.params;
  if (resource === 'content') {
    const content = await SiteContent.findOne({ key: 'profile' }).lean();
    return res.json({ content });
  }
  const Model = models[resource];
  if (!Model) return res.status(404).json({ message: 'Unknown admin resource.' });
  const sort = resource === 'messages' ? { createdAt: -1 } : { order: 1, createdAt: -1 };
  const items = await Model.find().sort(sort).lean();
  return res.json({ items });
}

export async function createResource(req, res) {
  const { resource } = req.params;
  const Model = models[resource];
  if (!Model || resource === 'messages') return res.status(404).json({ message: 'Unknown admin resource.' });
  const data = parse(resource, req.body);
  if (resource === 'blog' && data.published) data.publishedAt = new Date();
  const item = await Model.create(data);
  return res.status(201).json({ item });
}

export async function updateResource(req, res) {
  const { resource, id } = req.params;
  const data = parse(resource, req.body);
  if (resource === 'content') {
    const content = await SiteContent.findOneAndUpdate(
      { key: 'profile' },
      { $set: data },
      { new: true, upsert: true, runValidators: true }
    );
    return res.json({ content });
  }
  const Model = models[resource];
  if (!Model) return res.status(404).json({ message: 'Unknown admin resource.' });
  if (resource === 'blog' && data.published) data.publishedAt = new Date();
  const item = await Model.findByIdAndUpdate(id, data, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'Record not found.' });
  return res.json({ item });
}

export async function deleteResource(req, res) {
  const { resource, id } = req.params;
  const Model = models[resource];
  if (!Model) return res.status(404).json({ message: 'Unknown admin resource.' });
  const item = await Model.findByIdAndDelete(id);
  if (!item) return res.status(404).json({ message: 'Record not found.' });
  return res.json({ message: 'Record deleted.' });
}
