const { useState, useEffect, useRef } = React;
const data = window.PORTFOLIO;

/* ---------- Icons ---------- */
const PATHS = {
  projects: 'M3 5h18v14H3zM10 9l5 3-5 3z',
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16 16l5 5',
  mail: 'M3 5h18v14H3zM3 7l9 6 9-6',
  github: 'M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.2A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21',
  linkedin: 'M4 4h16v16H4zM8 10v7M8 7v.01M12 17v-7M12 13c0-4 5-4 5 0v4',
  theme: 'M21 12.800A9 9 0 1 1 11.200 3a7 7 0 0 0 9.8 9.800z'
};

function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={PATHS[name]} />
    </svg>
  );
}

/* ---------- Routing: the part after # decides the page ---------- */
function useRoute() {
  const read = () => window.location.hash.replace(/^#\/?/, '') || 'projects';
  const [route, setRoute] = useState(read);
  useEffect(() => {
    const onChange = () => { setRoute(read()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}

/* ---------- Shared pieces ---------- */
function Flow({ flow }) {
  return (
    <div className="flow">
      {flow.map((column, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span className="flow__link" />}
          <div className="flow__col">
            {column.map((box) => (
              <span key={box} className="node">{box}</span>
            ))}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

function Thumb({ project }) {
  return (
    <div className="thumb" style={{ background: project.color }} aria-hidden="true">
      <strong>{project.thumb}</strong>
      <Flow flow={project.flow} />
      <span className="thumb__badge">{project.chapters.length} chapters</span>
    </div>
  );
}

function VideoCard({ project, row }) {
  return (
    <a className={'video' + (row ? ' video--row' : '')} href={'#/watch/' + project.id}>
      <Thumb project={project} />
      <div className="video__info">
        <h3>{project.title}</h3>
        <p className="muted">{project.tags.filter((t) => t !== 'Java 21').slice(0, 3).join(', ')}</p>
        {row && <p className="muted video__summary">{project.summary}</p>}
      </div>
    </a>
  );
}

function Playlist({ group }) {
  return (
    <article className="playlist">
      <div className="playlist__cover" style={{ '--c': group.color }}>
        <strong>{group.title}</strong>
      </div>
      <ul className="chips">
        {group.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </article>
  );
}

/* ---------- Channel header ---------- */
function Channel({ tab }) {
  const [open, setOpen] = useState(false);
  const tabs = ['projects', 'skills', 'about', 'contact'];

  return (
    <header>
      <div className="channel">
        <img className="channel__photo" src={data.photo} alt={'Photo of ' + data.name} width="160" height="160" />
        <div>
          <h1>{data.name}</h1>
          <p className="channel__meta">
            <b>{data.handle}</b>
            <span className="muted">{data.projects.length} projects</span>
            <span className="muted">CGPA {data.education.cgpa}</span>
          </p>
          <p className="muted channel__bio">
            {data.headline}. Looking for software engineering internships.{' '}
            <button className="more" onClick={() => setOpen(!open)} aria-expanded={open}>
              {open ? 'Show less' : '...more'}
            </button>
          </p>
          {open && <p className="channel__bio">{data.about[0]}</p>}
          <div className="actions">
            <a className="pill pill--solid" href="#/contact">Contact me</a>
            <a className="pill" href={data.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a className="pill" href={data.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
      </div>

      <nav className="tabs" aria-label="Channel">
        {tabs.map((name) => (
          <a key={name} href={'#/' + name} aria-current={tab === name ? 'page' : undefined}>
            {name[0].toUpperCase() + name.slice(1)}
          </a>
        ))}
      </nav>
    </header>
  );
}

/* ---------- Tabs ---------- */
function Projects() {
  const filters = ['All', 'Java', 'Spring Boot', 'React', 'Docker', 'MySQL'];
  const [filter, setFilter] = useState('All');
  const shown = data.projects.filter((p) => filter === 'All' || p.tags.includes(filter));
  return (
    <React.Fragment>
      <div className="filters" role="group" aria-label="Filter projects by technology">
        {filters.map((f) => (
          <button key={f} className="filter" aria-pressed={f === filter} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="grid">{shown.map((p) => <VideoCard key={p.id} project={p} />)}</div>
    </React.Fragment>
  );
}

function Skills() {
  return (
    <React.Fragment>
      <div className="grid">{data.skills.map((g) => <Playlist key={g.title} group={g} />)}</div>
      <section className="shelf">
        <h2>Currently strengthening</h2>
        <ul className="chips">{data.learning.map((item) => <li key={item}>{item}</li>)}</ul>
      </section>
    </React.Fragment>
  );
}

function About() {
  const edu = data.education;
  return (
    <div className="about">
      <section>
        <h2>Description</h2>
        {data.about.map((text) => <p key={text}>{text}</p>)}
        <h2>Education</h2>
        <p><b>{edu.college}</b><br />{edu.degree}<br />
          <span className="muted">{edu.years}, CGPA {edu.cgpa}</span></p>
      </section>
      <section>
        <h2>Details</h2>
        <dl>
          {data.facts.map(([key, value]) => (
            <div key={key}><dt className="muted">{key}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <h2>Certificates</h2>
        <ul className="certs">
          {data.certificates.map(([title, by]) => (
            <li key={title}>{title}<span className="muted">{by}</span></li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function Contact() {
  const empty = { name: '', email: '', message: '' };
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');

  const change = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
    setStatus('');
  };

  const submit = (e) => {
    e.preventDefault();
    const found = {};
    if (form.name.trim().length < 2) found.name = 'Enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) found.email = 'Enter an email like name@example.com.';
    if (form.message.trim().length < 10) found.message = 'Write at least 10 characters.';
    setErrors(found);
    if (Object.keys(found).length) return;

    const subject = 'Portfolio message from ' + form.name.trim();
    const body = form.message.trim() + '\n\nFrom: ' + form.name.trim() + ' (' + form.email.trim() + ')';
    window.location.href = 'mailto:' + data.email +
      '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    setStatus('Your email app should open. If it does not, write to ' + data.email + '.');
  };

  const field = (name, label, Tag = 'input', type = 'text') => (
    <label className="field">
      <span className="sr-only">{label}</span>
      <Tag name={name} placeholder={label} value={form[name]} onChange={change}
        aria-invalid={Boolean(errors[name])}
        {...(Tag === 'input' ? { type } : { rows: 3 })} />
      {errors[name] && <small role="alert">{errors[name]}</small>}
    </label>
  );

  return (
    <div className="comments">
      <h2>Leave a message</h2>
      <p className="muted">It opens in your email app. Nothing is stored or posted here.</p>
      <form onSubmit={submit} noValidate>
        {field('name', 'Your name')}
        {field('email', 'Your email', 'input', 'email')}
        {field('message', 'Add a message...', 'textarea')}
        <div className="actions actions--end">
          <button type="button" className="pill pill--text"
            onClick={() => { setForm(empty); setErrors({}); setStatus(''); }}>Cancel</button>
          <button type="submit" className="pill pill--solid">Send</button>
        </div>
        <p role="status">{status}</p>
      </form>
      <p>Or email <a className="link" href={'mailto:' + data.email}>{data.email}</a></p>
    </div>
  );
}

/* ---------- "Watch" page for one project ---------- */
function Watch({ project }) {
  return (
    <div className="watch">
      <div className="watch__main">
        <h1 className="watch__title">{project.title}</h1>
        <div className="watch__owner">
          <a href="#/home" className="owner">
            <img src={data.photo} alt="" width="40" height="40" />
            <b>{data.name}</b>
          </a>
          <div className="actions">
            <a className="pill pill--solid" href={project.github} target="_blank" rel="noopener noreferrer">View code</a>
            {project.demo && <a className="pill" href={project.demo} target="_blank" rel="noopener noreferrer">Live demo</a>}
          </div>
        </div>

        <div className="box">
          <p>{project.summary}</p>
          <ul className="chips" aria-label="Technologies">
            {project.tags.filter((t) => !(t === 'Java' && project.tags.includes('Java 21'))).map((t) => <li key={t}>{t}</li>)}
          </ul>
          <h2>Chapters</h2>
          <ol className="chapters">
            {project.chapters.map(([name, text]) => (
              <li key={name}><b>{name}</b><span className="muted">{text}</span></li>
            ))}
          </ol>
        </div>
      </div>

      <aside className="watch__next">
        <h2>Up next</h2>
        {data.projects.filter((p) => p.id !== project.id).map((p) => <VideoCard key={p.id} project={p} row />)}
      </aside>
    </div>
  );
}

/* ---------- Search results ---------- */
function Results({ query }) {
  const q = query.trim().toLowerCase();
  const found = data.projects.filter((p) =>
    [p.title, p.summary, ...p.tags].join(' ').toLowerCase().includes(q));
  return (
    <div className="results">
      <p className="muted" role="status">
        {found.length ? found.length + (found.length === 1 ? ' project' : ' projects') + ' for "' + query + '"'
          : 'No projects for "' + query + '". Try Java, React or Docker.'}
      </p>
      {found.map((p) => <VideoCard key={p.id} project={p} row />)}
    </div>
  );
}

/* ---------- Search: an icon that opens into an input ---------- */
function Search({ query, setQuery }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const input = useRef(null);
  const expanded = open || query !== '';

  // Clicking or tapping anywhere else closes an empty search
  useEffect(() => {
    const outside = (e) => {
      if (!box.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);

  return (
    <div ref={box} className={'search' + (expanded ? ' is-open' : '')}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => { if (document.activeElement !== input.current) setOpen(false); }}
      onBlur={(e) => { if (!box.current.contains(e.relatedTarget) && !box.current.matches(':hover')) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === 'Escape') { setQuery(''); setOpen(false); document.activeElement.blur(); } }}>
      <button type="button" aria-label="Search projects" aria-expanded={expanded}
        onClick={() => { setOpen(true); input.current.focus(); }}>
        <Icon name="search" />
      </button>
      <input ref={input} type="search" placeholder="Search projects" aria-label="Search projects"
        tabIndex={expanded ? 0 : -1} value={query}
        onFocus={() => setOpen(true)} onChange={(e) => setQuery(e.target.value)} />
    </div>
  );
}

/* ---------- App ---------- */
function App() {
  const route = useRoute();
  const [query, setQuery] = useState('');
  const [theme, setTheme] = useState(document.documentElement.dataset.theme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch (e) {}
  }, [theme]);

  useEffect(() => { setQuery(''); }, [route]);

  const pages = { projects: Projects, skills: Skills, about: About, contact: Contact };
  const project = data.projects.find((p) => route === 'watch/' + p.id);
  const tab = pages[route] ? route : 'projects';
  const Page = pages[tab];

  let content;
  if (query.trim()) content = <Results query={query} />;
  else if (project) content = <Watch key={project.id} project={project} />;
  else content = <React.Fragment><Channel tab={tab} /><div className="page"><Page /></div></React.Fragment>;

  const links = [
    ['Projects', 'projects', '#/projects'],
    ['GitHub', 'github', data.github],
    ['LinkedIn', 'linkedin', data.linkedin],
    ['Email', 'mail', 'mailto:' + data.email]
  ];

  return (
    <React.Fragment>
      <div className="topbar">
        <a className="brand" href="#/projects" onClick={() => setQuery('')}>Bhoomika</a>
        <nav className="topnav" aria-label="Main">
          {links.map(([label, icon, href]) => (
            <a key={label} href={href} onClick={() => setQuery('')}
              {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              aria-current={href === '#/' + tab && !query ? 'page' : undefined}>
              <Icon name={icon} /><span>{label}</span>
            </a>
          ))}
        </nav>
        <div className="tools">
          <Search query={query} setQuery={setQuery} />
          <button className="round" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme'}>
            <Icon name="theme" />
          </button>
        </div>
      </div>

      <main>{content}</main>
    </React.Fragment>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
