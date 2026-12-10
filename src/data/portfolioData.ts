import { ProfileData } from "@/src/types";
import hexbufferPreview from "@/assets/hexbuffer.png";
import pingPreview from "@/assets/ping.png";

export const portfolioData: ProfileData = {
  name: "Muhammad Arham",
  handle: "arhamymr",
  role: "Software Developer",
  headline: "Software developer building modern web applications, scalable backend services, and robust digital solutions.",
  location: "Indonesia",
  updatedAt: "Dec, 2026",
  timezoneLabel: "UTC+7",
  email: "arhamymr@gmail.com",
  status: "Open for opportunities & collaborations",
  github: "https://github.com/arhamymr",
  linkedin: "https://www.linkedin.com/in/arhamymr/",
  instagram: "https://instagram.com/arhamymr",
  avatarUrl: "https://avatars.githubusercontent.com/u/11697867?v=4",
  about: [
    "I'm a software developer passionate about building clean, responsive, and intuitive web applications. I focus on delivering seamless digital experiences with modern web technologies, placing high value on usability, performance, and attention to detail.",
    "Across the stack, I work on resilient backend architectures, efficient APIs, and scalable systems. I enjoy solving complex problems, designing maintainable codebases, and exploring new tools and engineering patterns."
  ],
  skillGroups: [
    {
      category: "Frontend & Web",
      skills: [
        { name: "React 18/19", level: "Advanced" },
        { name: "Next.js (App Router)", level: "Advanced" },
        { name: "TypeScript", level: "Advanced" },
        { name: "Tailwind CSS", level: "Advanced" },
        { name: "Chakra UI", level: "Proficient" },
        { name: "WebAssembly (WASM)", level: "Intermediate" },
      ],
    },
    {
      category: "Backend & Systems",
      skills: [
        { name: "Go (Golang)", level: "Advanced" },
        { name: "Nest.js", level: "Advanced" },
        { name: "Node.js", level: "Advanced" },
        { name: "Rust", level: "Proficient" },
        { name: "Actix Web / SeaORM", level: "Proficient" },
        { name: "C Language", level: "Intermediate" },
      ],
    },
    {
      category: "Databases & DevOps",
      skills: [
        { name: "PostgreSQL", level: "Proficient" },
        { name: "Redis", level: "Proficient" },
        { name: "Docker", level: "Proficient" },
        { name: "REST & Microservices", level: "Advanced" },
        { name: "PASETO & JWT Auth", level: "Advanced" },
        { name: "Git & GitHub CI", level: "Advanced" },
      ],
    },
  ],
  experiences: [
    {
      role: "Web Developer",
      company: "Telkom Indonesia",
      type: "Full-time",
      period: "Jun 2020 - Now",
      location: "Indonesia",
      description:
        "Developing scalable web applications, enterprise digital platforms, and high-performance digital services.",
      skills: ["Web Development", "JavaScript", "TypeScript", "React", "Frontend Ecosystems"],
      previewImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80",
    },
  ],
  projects: [
    {
      id: "hexbuffer",
      title: "Hexbuffer",
      slug: "hexbuffer",
      tagline: "The developer's toolkit for web testing & security.",
      description:
        "Desktop workspace for HTTP inspection, API testing, and security research. Intercept requests, replay traffic, and debug endpoints in real time.",
      tags: ["Security", "HTTP Proxy", "API Testing", "Traffic Replay", "Real-Time"],
      category: "systems",
      link: "https://0xbuffer.com/",
      displayUrl: "0xbuffer.com",
      featured: true,
      previewImage: hexbufferPreview,
    },
    {
      id: "ping",
      title: "Ping",
      slug: "ping",
      tagline: "Think twice. Strike once.",
      description:
        "Permanent ink on cotton paper, with the steel, rhythm, and restraint of a real typewriter. Features a moving 42-block rack, Tipp-Ex patching, and tactile mechanical audio.",
      tags: ["Typewriter", "Interactive Web", "3D / Motion", "Sound Design"],
      category: "frontend",
      link: "https://pinggg.ai.studio/",
      displayUrl: "pinggg.ai.studio",
      featured: true,
      previewImage: pingPreview,
    },
    {
      id: "hexbuffer-proxy",
      title: "Hexbuffer Proxy",
      slug: "hexbuffer-proxy",
      tagline: "HTTPS MITM proxy written in Rust with dynamic TLS certificate forging.",
      description:
        "An HTTPS MITM (Man-in-the-Middle) proxy written in Rust. It intercepts encrypted HTTPS traffic by dynamically generating TLS certificates for target domains, allowing inspection and modification of request/response data.",
      tags: ["Crates.io", "Docs.rs", "Rust", "License"],
      badges: [
        { label: "Crates.io", url: "https://crates.io/crates/hexbuffer-proxy" },
        { label: "Docs.rs", url: "https://docs.rs/hexbuffer-proxy" },
        { label: "Rust" },
        { label: "License", url: "https://github.com/dev-celestia/hexbuffer-proxy#readme" },
      ],
      category: "systems",
      link: "https://github.com/dev-celestia/hexbuffer-proxy",
      displayUrl: "github.com/dev-celestia",
      github: "https://github.com/dev-celestia/hexbuffer-proxy",
      featured: true,
    },
  ],
  posts: [
    {
      id: "rendering-fundamentals",
      title: "Rendering Fundamentals in React 18 & Next.js",
      slug: "rendering-fundamentals",
      tag: "React / Next.js",
      date: "Recent",
      readTime: "4 min read",
      overview:
        "React 18 and Next.js introduced new paradigms to render web applications. Here is how to understand the differences between Server Components, Client Components, and hydration runtimes.",
      fullContent: [
        "Before React 18, the primary way to render your application using React was entirely on the client, or via whole-page server-side rendering (SSR) where the entire HTML was sent and then required full-page hydration.",
        "Now, with React Server Components (RSC) and the Next.js App directory, React can render on the client and the server at the granular component level.",
        "By default, components in modern Next.js are Server Components, allowing you to easily render on the server and dramatically reduce the bundle size of JavaScript sent over the wire to the browser.",
        "You can interleave Server and Client Components seamlessly: import Client Components into Server trees, or pass Server Components as children or props to Client Components. Behind the scenes, React merges the work of both environments into a unified UI.",
      ],
    },
    {
      id: "cool-stuff-collection",
      title: "Really Cool Stuff for Your Developer Collection",
      slug: "cool-stuff-collection",
      tag: "Tooling & Tech",
      date: "Recent",
      readTime: "3 min read",
      overview:
        "A curated assemblage of top-tier developer utilities, low-level compilers, and craft-first libraries worth exploring for any serious engineer.",
      fullContent: [
        "If you are a discerning developer who appreciates handpicked treasures, crafting software tools requires finding the best foundations in the ecosystem.",
        "From minimalist desktop runners using Tauri to modern headless CMS integrations and zero-cost abstraction libraries in Rust, good tools elevate daily development.",
        "Keep your toolchain lean, your dependencies scrutinized, and your focus on clean architectural principles.",
      ],
    },
    {
      id: "a-reflective-story",
      title: "A Story of Contrasts: Reflections on Human Nature",
      slug: "a-reflective-story",
      tag: "Essay",
      date: "Story",
      readTime: "5 min read",
      overview:
        "A personal narrative essay exploring the contrasting duality of character, perception, and lessons learned through life encounters.",
      fullContent: [
        "Life introduces us to remarkable individuals who defy simple categorizations. In software, as in life, the tension between outward appearances and internal reality often yields the most interesting discoveries.",
        "Observing the complexities of people reminds us why we build technology: to connect, to express, and to solve problems for real human beings with diverse stories.",
      ],
    },
  ],
};
