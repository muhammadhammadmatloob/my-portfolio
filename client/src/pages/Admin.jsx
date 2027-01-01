import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Mail,
  Orbit,
  Pencil,
  Plus,
  Save,
  Settings,
  Sparkles,
  Trash2,
  Upload,
  X
} from 'lucide-react';
import { api } from '../services/api.js';

const resources = {
  projects: {
    label: 'Projects',
    Icon: FolderKanban,
    fields: [
      ['title', 'Project title'],
      ['category', 'Category'],
      ['institution', 'Institution / client'],
      ['description', 'Description', 'textarea'],
      ['technologies', 'Technologies (comma separated)', 'csv'],
      ['imageUrl', 'Screenshot URL'],
      ['liveUrl', 'Live demo URL'],
      ['githubUrl', 'GitHub URL'],
      ['featured', 'Featured project', 'checkbox'],
      ['order', 'Display order', 'number']
    ],
    titleField: 'title'
  },
  skills: {
    label: 'Skills',
    Icon: Sparkles,
    fields: [
      ['name', 'Skill name'],
      ['category', 'Category'],
      ['order', 'Display order', 'number']
    ],
    titleField: 'name'
  },
  experience: {
    label: 'Experience',
    Icon: BriefcaseBusiness,
    fields: [
      ['title', 'Job title'],
      ['company', 'Company'],
      ['location', 'Location'],
      ['duration', 'Duration'],
      ['responsibilities', 'Responsibilities (one per line)', 'lines'],
      ['order', 'Display order', 'number']
    ],
    titleField: 'title'
  },
  education: {
    label: 'Education',
    Icon: GraduationCap,
    fields: [
      ['degree', 'Degree'],
      ['institution', 'Institution'],
      ['duration', 'Duration'],
      ['result', 'Result'],
      ['order', 'Display order', 'number']
    ],
    titleField: 'degree'
  },
  services: {
    label: 'Services',
    Icon: BriefcaseBusiness,
    fields: [
      ['title', 'Service title'],
      ['description', 'Description', 'textarea'],
      ['order', 'Display order', 'number']
    ],
    titleField: 'title'
  },
  blog: {
    label: 'Blog',
    Icon: BookOpen,
    fields: [
      ['title', 'Post title'],
      ['slug', 'URL slug'],
      ['excerpt', 'Excerpt', 'textarea'],
      ['content', 'Content', 'textarea'],
      ['tags', 'Tags (comma separated)', 'csv'],
      ['published', 'Published', 'checkbox']
    ],
    titleField: 'title'
  },
  messages: { label: 'Messages', Icon: Mail, fields: [], titleField: 'subject' },
  content: {
    label: 'Content',
    Icon: Settings,
    fields: [
      ['name', 'Name'],
      ['title', 'Professional title'],
      ['availability', 'Availability badge'],
      ['heroDescription', 'Hero description', 'textarea'],
      ['about', 'About text', 'textarea'],
      ['location', 'Location'],
      ['email', 'Email'],
      ['phone', 'Phone'],
      ['linkedin', 'LinkedIn URL'],
      ['github', 'GitHub URL'],
      ['facebook', 'Facebook URL'],
      ['youtube', 'YouTube URL'],
      ['interests', 'Interests (comma separated)', 'csv']
    ],
    titleField: 'name'
  }
};

function toFormValue(value, type) {
  if (type === 'csv') return Array.isArray(value) ? value.join(', ') : value || '';
  if (type === 'lines') return Array.isArray(value) ? value.join('\n') : value || '';
  if (type === 'checkbox') return Boolean(value);
  return value ?? '';
}

function toPayload(form, fields) {
  return Object.fromEntries(
    fields.map(([name, , type]) => {
      const value = form[name];
      if (type === 'csv') return [name, String(value || '').split(',').map((item) => item.trim()).filter(Boolean)];
      if (type === 'lines') return [name, String(value || '').split('\n').map((item) => item.trim()).filter(Boolean)];
      if (type === 'number') return [name, Number(value || 0)];
      if (type === 'checkbox') return [name, Boolean(value)];
      return [name, value || ''];
    })
  );
}

export default function Admin() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(Boolean(localStorage.getItem('hammadspace_token')));
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [active, setActive] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [items, setItems] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({});
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const resource = resources[active];

  const loadStats = useCallback(async () => {
    const data = await api.adminStats();
    setStats(data.stats);
  }, []);

  const loadResource = useCallback(async (name) => {
    if (name === 'dashboard') {
      await loadStats();
      return;
    }
    const data = await api.list(name);
    if (name === 'content') {
      setItems(data.content ? [data.content] : []);
      setEditing(data.content || {});
      setForm(
        Object.fromEntries(
          resources.content.fields.map(([field, , type]) => [field, toFormValue(data.content?.[field], type)])
        )
      );
    } else {
      setItems(data.items || []);
      setEditing(null);
      setForm({});
    }
  }, [loadStats]);

  useEffect(() => {
    if (!checking) return;
    api
      .me()
      .then((data) => setUser(data.user))
      .catch(() => localStorage.removeItem('hammadspace_token'))
      .finally(() => setChecking(false));
  }, [checking]);

  useEffect(() => {
    if (!user) return;
    setError('');
    loadResource(active).catch((err) => setError(err.message));
  }, [active, loadResource, user]);

  const login = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      const data = await api.login(loginForm);
      localStorage.setItem('hammadspace_token', data.token);
      setUser(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('hammadspace_token');
    setUser(null);
    setStats(null);
  };

  const startEdit = (item) => {
    setEditing(item);
    setForm(
      Object.fromEntries(resource.fields.map(([field, , type]) => [field, toFormValue(item[field], type)]))
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startCreate = () => {
    setEditing({});
    setForm(Object.fromEntries(resource.fields.map(([field, , type]) => [field, type === 'checkbox' ? false : ''])));
    setError('');
    setNotice('');
    // Bring the new-item form into view and focus its first field so the
    // Add button visibly does something on every screen size.
    requestAnimationFrame(() => {
      const formEl = document.getElementById('admin-editor-form');
      formEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      formEl?.querySelector('input, textarea, select')?.focus({ preventScroll: true });
    });
  };

  const save = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setNotice('');
    try {
      const payload = toPayload(form, resource.fields);
      if (active === 'content') {
        await api.update('content', 'profile', payload);
      } else if (editing?._id) {
        await api.update(active, editing._id, payload);
      } else {
        await api.create(active, payload);
      }
      setNotice(`${resource.label} saved. The public portfolio now uses the updated database content.`);
      await loadResource(active);
      await loadStats().catch(() => null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const remove = async (item) => {
    if (!window.confirm(`Delete "${item[resource.titleField] || 'this item'}" permanently?`)) return;
    try {
      await api.remove(active, item._id);
      setNotice('Item deleted.');
      await loadResource(active);
      await loadStats().catch(() => null);
    } catch (err) {
      setError(err.message);
    }
  };

  const toggleMessage = async (item) => {
    try {
      await api.update('messages', item._id, { isRead: !item.isRead });
      await loadResource('messages');
      await loadStats().catch(() => null);
    } catch (err) {
      setError(err.message);
    }
  };

  const upload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setLoading(true);
    setError('');
    try {
      const data = await api.uploadImage(file);
      setForm((current) => ({ ...current, imageUrl: data.url }));
      setNotice('Screenshot uploaded and attached to this project.');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      event.target.value = '';
    }
  };

  const statCards = useMemo(
    () =>
      stats
        ? [
            ['Projects', stats.projects, FolderKanban],
            ['Skills', stats.skills, Sparkles],
            ['Blog Posts', stats.blogPosts, BookOpen],
            ['Messages', stats.messages, Mail],
            ['Unread', stats.unreadMessages, Mail],
            ['Visitors', stats.visitors, BarChart3]
          ]
        : [],
    [stats]
  );

  if (checking) {
    return <main className="grid min-h-screen place-items-center px-4 pt-24"><p className="muted">Opening Mission Control...</p></main>;
  }

  if (!user) {
    return (
      <main className="section-shell grid min-h-[100dvh] place-items-center pt-28 sm:pt-32">
        <form onSubmit={login} className="glass w-full min-w-0 max-w-md rounded-[2rem] p-6 min-[430px]:p-8">
          <div className="planet mx-auto grid h-24 w-24 place-items-center">
            <Orbit className="relative z-10 text-white" size={38} />
          </div>
          <h1 className="mt-7 text-center font-display text-[clamp(1.6rem,7vw,1.875rem)] font-bold">Mission Control</h1>
          <p className="muted mt-2 text-center leading-7">Sign in to manage Hammad content, projects and messages.</p>
          <div className="mt-7">
            <label htmlFor="admin-email">Admin email</label>
            <input id="admin-email" type="email" className="field mt-2" value={loginForm.email} onChange={(event) => setLoginForm({ ...loginForm, email: event.target.value })} required autoComplete="username" />
          </div>
          <div className="mt-5">
            <label htmlFor="admin-password">Password</label>
            <input id="admin-password" type="password" className="field mt-2" value={loginForm.password} onChange={(event) => setLoginForm({ ...loginForm, password: event.target.value })} required autoComplete="current-password" />
          </div>
          {error ? <p role="alert" className="mt-5 rounded-2xl border border-red-400/40 bg-red-400/10 p-4 text-sm font-semibold text-red-200">{error}</p> : null}
          <button type="submit" disabled={loading} className="btn-primary mt-7 w-full">
            {loading ? 'Signing in...' : 'Sign in securely'}
          </button>
          <Link to="/" className="muted mt-3 flex min-h-11 items-center justify-center text-center text-sm font-bold">Back to portfolio</Link>
        </form>
      </main>
    );
  }

  return (
    <main className="section-shell min-h-[100dvh] pt-28 sm:pt-32">
      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-5">
        <div>
          <span className="eyebrow">Admin Dashboard</span>
          <h1 className="mt-4 font-display text-[clamp(1.9rem,8vw,2.25rem)] font-bold">Mission Control</h1>
          <p className="muted mt-2 break-words">Signed in as {user.name} ({user.role})</p>
        </div>
        <button type="button" onClick={logout} className="btn-secondary max-[429px]:w-full">
          <LogOut size={18} /> Logout
        </button>
      </div>

      <div className="mt-7 grid min-w-0 gap-5 sm:mt-9 sm:gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside aria-label="Admin sections" className="glass no-scrollbar -mx-1 flex h-fit gap-1.5 overflow-x-auto overscroll-x-contain rounded-[1.75rem] p-2.5 px-3 lg:mx-0 lg:block lg:overflow-visible lg:p-3">
          {[{ label: 'Dashboard', Icon: LayoutDashboard, key: 'dashboard' }, ...Object.entries(resources).map(([key, value]) => ({ key, ...value }))].map(({ key, label, Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              className={`flex min-h-11 w-auto shrink-0 items-center gap-2.5 whitespace-nowrap rounded-2xl px-4 py-3 text-left font-bold transition lg:w-full lg:gap-3 ${active === key ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white' : 'muted hover:text-white'}`}
            >
              <Icon size={19} /> {label}
            </button>
          ))}
        </aside>

        <section className="min-w-0">
          {notice ? <p role="status" className="mb-5 break-words rounded-2xl border border-green-400/40 bg-green-400/10 p-4 font-semibold text-green-200">{notice}</p> : null}
          {error ? <p role="alert" className="mb-5 break-words rounded-2xl border border-red-400/40 bg-red-400/10 p-4 font-semibold text-red-200">{error}</p> : null}

          {active === 'dashboard' ? (
            <>
              <div className="grid gap-4 min-[480px]:grid-cols-2 xl:grid-cols-3">
                {statCards.map(([label, value, Icon]) => (
                  <article key={label} className="glass card-hover h-full rounded-3xl p-5 sm:p-6">
                    <Icon className="text-cyan-300" size={27} />
                    <div className="mt-5 font-display text-4xl font-bold">{value}</div>
                    <p className="muted mt-1 font-bold">{label}</p>
                  </article>
                ))}
              </div>
              <div className="glass mt-6 rounded-[1.75rem] p-5 min-[430px]:p-7">
                <h2 className="font-display text-2xl font-bold">Add Project workflow</h2>
                <p className="muted mt-3 leading-7">
                  Open Projects, choose Add new, enter the verified title, category, description and technologies,
                  upload a screenshot, add live/GitHub links when they exist, then save. It appears on the public
                  portfolio automatically from MongoDB.
                </p>
                <button type="button" className="btn-primary mt-6 w-full min-[480px]:w-auto" onClick={() => setActive('projects')}>
                  <Plus size={18} /> Manage projects
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <h2 className="break-words font-display text-[clamp(1.55rem,6.5vw,1.875rem)] font-bold">{resource.label}</h2>
                {active !== 'messages' && active !== 'content' ? (
                  <button type="button" className="btn-primary max-[429px]:w-full" onClick={startCreate}>
                    <Plus size={18} /> Add new
                  </button>
                ) : null}
              </div>

              {editing !== null && active !== 'messages' ? (
                <form id="admin-editor-form" onSubmit={save} className="glass mb-6 scroll-mt-32 rounded-[1.75rem] p-5 min-[430px]:p-6 sm:p-7">
                  <div className="mb-6 flex items-center justify-between gap-3">
                    <h3 className="min-w-0 break-words font-display text-lg font-bold min-[430px]:text-xl">
                      {active === 'content' ? 'Update portfolio content' : editing._id ? `Edit ${resource.label.slice(0, -1)}` : `Add ${resource.label.slice(0, -1)}`}
                    </h3>
                    {active !== 'content' ? (
                      <button type="button" className="glass grid h-11 w-11 shrink-0 place-items-center rounded-full" onClick={() => setEditing(null)} aria-label="Close editor">
                        <X size={18} />
                      </button>
                    ) : null}
                  </div>
                  <div className="grid min-w-0 gap-5 md:grid-cols-2">
                    {resource.fields.map(([field, label, type]) => (
                      <div key={field} className={type === 'textarea' ? 'min-w-0 md:col-span-2' : 'min-w-0'}>
                        <label htmlFor={`admin-${field}`}>{label}</label>
                        {type === 'textarea' ? (
                          <textarea id={`admin-${field}`} className="field mt-2 min-h-32" value={form[field] || ''} onChange={(event) => setForm({ ...form, [field]: event.target.value })} />
                        ) : type === 'checkbox' ? (
                          <label className="field mt-2 flex min-h-12 cursor-pointer items-center gap-3">
                            <input type="checkbox" className="h-5 w-5 shrink-0 accent-violet-500" checked={Boolean(form[field])} onChange={(event) => setForm({ ...form, [field]: event.target.checked })} />
                            Yes
                          </label>
                        ) : (
                          <input id={`admin-${field}`} type={type === 'number' ? 'number' : 'text'} className="field mt-2" value={form[field] ?? ''} onChange={(event) => setForm({ ...form, [field]: event.target.value })} />
                        )}
                      </div>
                    ))}
                  </div>
                  {active === 'projects' ? (
                    <label className="btn-secondary mt-6 w-full cursor-pointer min-[480px]:w-auto">
                      <Upload size={18} /> Upload project screenshot
                      <input type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="hidden" onChange={upload} />
                    </label>
                  ) : null}
                  <button type="submit" disabled={loading} className="btn-primary mt-6 w-full min-[480px]:w-auto">
                    <Save size={18} /> {loading ? 'Saving...' : 'Save changes'}
                  </button>
                </form>
              ) : null}

              <div className="grid gap-4">
                {items.length === 0 ? (
                  <div className="glass rounded-[1.75rem] p-6 text-center sm:p-8">
                    <p className="font-display text-xl font-bold">No {resource.label.toLowerCase()} yet</p>
                    <p className="muted mt-2">Use Add new to create the first record.</p>
                  </div>
                ) : (
                  items.map((item) => (
                    <article key={item._id || item.title || item.name} className="glass card-hover rounded-[1.75rem] p-5 sm:p-6">
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="break-words font-display text-lg font-bold min-[430px]:text-xl">{item[resource.titleField] || 'Untitled'}</h3>
                          <p className="muted mt-2 break-words leading-7">
                            {active === 'messages'
                              ? `${item.name} · ${item.email}`
                              : item.category || item.company || item.institution || item.excerpt || item.email || ''}
                          </p>
                          {active === 'messages' ? <p className="muted mt-3 whitespace-pre-wrap break-words leading-7">{item.message}</p> : null}
                          {active === 'messages' ? (
                            <span className={`mt-4 inline-block rounded-full px-3 py-1 text-xs font-extrabold ${item.isRead ? 'bg-slate-400/15 text-slate-300' : 'bg-cyan-400/15 text-cyan-200'}`}>
                              {item.isRead ? 'Read' : 'Unread'}
                            </span>
                          ) : null}
                        </div>
                        <div className="flex shrink-0 flex-wrap gap-2">
                          {active === 'messages' ? (
                            <button type="button" className="btn-secondary !min-h-11 !px-3 !py-2 text-sm" onClick={() => toggleMessage(item)}>
                              Mark {item.isRead ? 'unread' : 'read'}
                            </button>
                          ) : active !== 'content' ? (
                            <button type="button" className="glass grid h-11 w-11 place-items-center rounded-full" onClick={() => startEdit(item)} aria-label="Edit item">
                              <Pencil size={17} />
                            </button>
                          ) : null}
                          {active !== 'content' ? (
                            <button type="button" className="glass grid h-11 w-11 place-items-center rounded-full text-red-300" onClick={() => remove(item)} aria-label="Delete item">
                              <Trash2 size={17} />
                            </button>
                          ) : null}
                        </div>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </>
          )}
        </section>
      </div>
    </main>
  );
}
