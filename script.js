/* All the text on the site lives here. Edit this file to update your portfolio. */
window.PORTFOLIO = {
  name: 'Bhoomika Jivireddy',
  handle: '@BhoomikaJivireddy',
  headline: 'Java backend developer and CSE (AI) student',
  email: 'bhoomikajivireddy@gmail.com',
  github: 'https://github.com/BhoomikaJivireddy',
  linkedin: 'https://www.linkedin.com/in/bhoomika-jivireddy-b5101034a/',
  photo: 'assets/dp.jpg',

  about: [
    "I'm a 3rd-year B.Tech student in Computer Science and Engineering (Artificial Intelligence) at Vignan's Institute of Information Technology. I enjoy understanding how software systems work behind the screen, which is why I focus on Java and backend development.",
    "I've worked on projects involving REST APIs, databases, authentication, asynchronous job processing and distributed workers. Through these projects, I've been learning how individual components work together to build reliable applications.",
    "I'm looking for software engineering internship opportunities where I can learn from experienced engineers and contribute to real products."
  ],

  facts: [
    ['Location', 'Visakhapatnam, Andhra Pradesh, India'],
    ['Graduation', '2028 (Expected)'],
    ['Languages', 'Telugu, English']
  ],

  education: {
    college: "Vignan's Institute of Information Technology",
    degree: 'B.Tech, Computer Science and Engineering (Artificial Intelligence)',
    years: '2024 – 2028 (Expected)',
    cgpa: '8.7'
  },

  certificates: [
    ['Programming in Java', 'NPTEL'],
    ['Introduction to Artificial Intelligence', 'Infosys Springboard'],
    ['Python Essentials', 'Cisco Networking Academy'],
    ['Introduction to CSS', 'Cisco Networking Academy'],
    ['Introduction to HTML', 'SoloLearn']
  ],

  learning: ['Data structures and algorithms', 'Java', 'Spring Boot', 'Backend development',
    'Distributed systems', 'Database concepts', 'CS fundamentals'],

  skills: [
    { title: 'Languages', color: '#7a3b12', items: ['Java', 'C', 'Python', 'SQL', 'JavaScript'] },
    { title: 'Backend', color: '#1e3a8a', items: ['Spring Boot', 'Spring Security', 'REST APIs', 'JPA / Hibernate', 'Spring AMQP'] },
    { title: 'Database and messaging', color: '#14532d', items: ['MySQL', 'Redis', 'RabbitMQ'] },
    { title: 'Frontend', color: '#6b1e4e', items: ['HTML', 'CSS', 'React', 'JavaScript'] },
    { title: 'DevOps and monitoring', color: '#115e59', items: ['Docker', 'Docker Compose', 'Nginx', 'Prometheus', 'Grafana', 'Loki', 'Grafana Alloy'] },
    { title: 'Tools', color: '#3f3f46', items: ['Git', 'GitHub', 'IntelliJ IDEA', 'VS Code', 'Postman', 'Maven', 'GitHub Actions'] }
  ],

  /* flow: columns of boxes on the thumbnail, left to right.
     chapters: [title, description, ...] shown on the project page. */
  projects: [
    {
      id: 'job-platform',
      title: 'Distributed Job Scheduling and Execution Platform',
      thumb: 'Distributed job scheduler',
      color: '#1e3a8a',
      summary: 'A distributed job processing platform that accepts background jobs, places them in a message queue and distributes execution across independent worker containers. It includes retry handling, worker recovery and monitoring.',
      tags: ['Java', 'Java 21', 'Spring Boot', 'MySQL', 'RabbitMQ', 'React', 'Docker', 'Docker Compose', 'Nginx', 'Prometheus', 'Grafana', 'Loki'],
      github: 'https://github.com/BhoomikaJivireddy/distributed-job-scheduling-platform',
      demo: '',
      flow: [['Nginx'], ['Spring Boot API', 'MySQL'], ['RabbitMQ'], ['Worker 1', 'Worker 2', 'Worker 3']],
      chapters: [
        ['Submit a job', 'Requests reach the application through an Nginx reverse proxy. Jobs are submitted asynchronously.', ['Nginx', 'Spring Boot API']],
        ['Queue it', 'The job is placed in a RabbitMQ message queue.', ['Spring Boot API', 'RabbitMQ']],
        ['Run concurrently', 'Three independent Dockerized workers execute jobs at the same time.', ['RabbitMQ', 'Worker 1', 'Worker 2', 'Worker 3']],
        ['Retry failures', 'Failed job attempts are retried.', ['RabbitMQ', 'Worker 2']],
        ['Recover a worker', 'Heartbeats and leases detect a failed worker, and its job is reassigned.', ['Worker 1', 'Worker 3'], 'Worker 2'],
        ['Monitor', 'Prometheus and Grafana track metrics. Loki and Grafana Alloy collect logs.', ['Spring Boot API', 'Worker 1', 'Worker 2', 'Worker 3']]
      ]
    },
    {
      id: 'smart-campus',
      title: 'Smart Campus: Complaint and Maintenance Portal',
      thumb: 'Smart campus portal',
      color: '#14532d',
      summary: 'A role-based campus management platform that helps students submit complaints and track their progress while administrators and maintenance staff manage assignments and resolutions.',
      tags: ['React', 'JavaScript', 'Supabase', 'PostgreSQL', 'Authentication', 'Storage', 'Role-based access'],
      github: 'https://github.com/BhoomikaJivireddy/resolve-my-space',
      demo: 'https://resolve-my-space-1rsi.vercel.app/',
      flow: [['Student'], ['Complaint'], ['Admin'], ['Staff']],
      chapters: [
        ['Register', 'A student registers a complaint.', ['Student', 'Complaint']],
        ['Assign', 'An administrator assigns the complaint.', ['Complaint', 'Admin', 'Staff']],
        ['Resolve', 'Maintenance staff work on it and manage its status.', ['Staff']],
        ['Track', 'The student follows progress through notifications and updates.', ['Student', 'Complaint']]
      ]
    },
    {
      id: 'url-shortener',
      title: 'URL Shortener with Analytics',
      thumb: 'URL shortener and analytics',
      color: '#6b1e4e',
      summary: 'A full-stack URL shortening application with a Spring Boot backend. Signed-in users can create and manage short links, generate QR codes and view click analytics.',
      tags: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'Redis', 'Spring Security', 'JWT', 'Docker'],
      github: 'https://github.com/BhoomikaJivireddy/url-shortenerr',
      demo: 'https://url-shortener-seven-kappa-75.vercel.app/',
      flow: [['User'], ['Spring Boot API'], ['Redis', 'MySQL']],
      chapters: [
        ['Sign in', 'JWT authentication keeps each user\'s links separate.', ['User', 'Spring Boot API']],
        ['Shorten', 'Create short links with custom codes and expiry.', ['Spring Boot API', 'MySQL']],
        ['Cache', 'Redis handles caching and MySQL keeps the data.', ['Redis', 'MySQL']],
        ['Analyse', 'View click analytics and generate QR codes.', ['User', 'Spring Boot API']]
      ]
    }
  ]
};
