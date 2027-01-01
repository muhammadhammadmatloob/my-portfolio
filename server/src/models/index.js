import mongoose from 'mongoose';

const { Schema } = mongoose;
const timestamps = { timestamps: true };

const userSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ['admin', 'editor'], default: 'admin' }
  },
  timestamps
);

const projectSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    institution: { type: String, default: '', trim: true },
    description: { type: String, required: true, trim: true },
    technologies: [{ type: String, trim: true }],
    imageUrl: { type: String, default: '', trim: true },
    liveUrl: { type: String, default: '', trim: true },
    githubUrl: { type: String, default: '', trim: true },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 }
  },
  timestamps
);

const skillSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 }
  },
  timestamps
);
skillSchema.index({ name: 1, category: 1 }, { unique: true });

const experienceSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    company: { type: String, required: true, trim: true },
    location: { type: String, default: '', trim: true },
    duration: { type: String, required: true, trim: true },
    responsibilities: [{ type: String, trim: true }],
    order: { type: Number, default: 0 }
  },
  timestamps
);

const educationSchema = new Schema(
  {
    degree: { type: String, required: true, trim: true },
    institution: { type: String, required: true, trim: true },
    duration: { type: String, required: true, trim: true },
    result: { type: String, default: '', trim: true },
    order: { type: Number, default: 0 }
  },
  timestamps
);

const serviceSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    order: { type: Number, default: 0 }
  },
  timestamps
);

const blogPostSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    excerpt: { type: String, default: '', trim: true },
    content: { type: String, default: '', trim: true },
    tags: [{ type: String, trim: true }],
    published: { type: Boolean, default: false },
    publishedAt: { type: Date, default: null }
  },
  timestamps
);

const messageSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, lowercase: true, trim: true, maxlength: 160 },
    subject: { type: String, required: true, trim: true, maxlength: 180 },
    message: { type: String, required: true, trim: true, maxlength: 4000 },
    isRead: { type: Boolean, default: false }
  },
  timestamps
);

const siteContentSchema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: 'profile' },
    name: String,
    title: String,
    availability: String,
    heroDescription: String,
    about: String,
    location: String,
    education: String,
    university: String,
    email: String,
    phone: String,
    linkedin: String,
    github: String,
    facebook: String,
    youtube: String,
    interests: [{ type: String, trim: true }]
  },
  timestamps
);

const visitorEventSchema = new Schema(
  {
    path: { type: String, default: '/', maxlength: 300 },
    referrer: { type: String, default: '', maxlength: 500 },
    userAgent: { type: String, default: '', maxlength: 500 }
  },
  timestamps
);

export const User = mongoose.model('User', userSchema);
export const Project = mongoose.model('Project', projectSchema);
export const Skill = mongoose.model('Skill', skillSchema);
export const Experience = mongoose.model('Experience', experienceSchema);
export const Education = mongoose.model('Education', educationSchema);
export const Service = mongoose.model('Service', serviceSchema);
export const BlogPost = mongoose.model('BlogPost', blogPostSchema);
export const Message = mongoose.model('Message', messageSchema);
export const SiteContent = mongoose.model('SiteContent', siteContentSchema);
export const VisitorEvent = mongoose.model('VisitorEvent', visitorEventSchema);
