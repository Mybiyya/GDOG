export const portfolioData = {
  hero: {
    name: "John Doe",
    role: "Full-Stack Software Engineer",
    description: "I build exceptional, high-performance digital experiences. Passionate about beautiful UI, scalable architecture, and clean code.",
    cta1: "View My Work",
    cta2: "Contact Me"
  },
  about: {
    bio: "Hello! I'm a software engineer with a passion for building robust web applications and solving complex problems. Over the past 5 years, I've had the privilege of working with startups and established companies, creating digital products that are both beautiful and functional.",
    skills: [
      { category: "Frontend", items: ["React", "Next.js", "TypeScript", "CSS / CSS Modules", "Framer Motion"] },
      { category: "Backend", items: ["Node.js", "Express", "Python", "Django", "PostgreSQL"] },
      { category: "Tools & DevOps", items: ["Git", "Docker", "AWS", "Vercel", "CI/CD"] }
    ]
  },
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with a custom CMS, Stripe integration, and real-time inventory management.",
      tech: ["Next.js", "Node.js", "PostgreSQL", "Stripe"],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=800&auto=format&fit=crop",
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "A productivity app featuring drag-and-drop kanban boards, real-time collaboration, and rich text editing.",
      tech: ["React", "Firebase", "Redux", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?q=80&w=800&auto=format&fit=crop",
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      id: 3,
      title: "AI Image Generator",
      description: "A web interface for a custom Stable Diffusion model, allowing users to generate and save AI art.",
      tech: ["Python", "FastAPI", "React", "Docker"],
      image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=800&auto=format&fit=crop",
      liveUrl: "#",
      githubUrl: "#"
    }
  ],
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com"
  }
};
