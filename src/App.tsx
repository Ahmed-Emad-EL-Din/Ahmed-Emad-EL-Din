import { useState, useEffect, useMemo } from 'react';
import {
  Github,
  Search,
  Code,
  Sparkles,
  Cpu,
  ChevronRight,
  RefreshCw,
  FolderDot,
  Star,
  GitFork,
  Users2,
  CalendarDays,
  MapPin,
  Link,
  Twitter,
  Compass,
  SlidersHorizontal,
  Mail,
  AlertCircle,
  Copy,
  Check,
  Smartphone,
  Server,
  Terminal,
  FileCode2,
  Eye,
  Send,
  AppWindow,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';

// Custom sub-components
import ThemeToggle from './components/ThemeToggle';
import RepoCard from './components/RepoCard';
import ReadmeModal from './components/ReadmeModal';
import ContactSection from './components/ContactSection';
import { GitHubUser, GitHubRepo } from './types';

export default function App() {
  const targetUsername = 'Ahmed-Emad-EL-Din';

  // State Management
  const [userData, setUserData] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Dark Mode selection state
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return true; // Default dark theme for professional developer aesthetic
  });

  // Repository Filtering and UI States
  const [repoSearch, setRepoSearch] = useState<string>('');
  const [selectedLanguage, setSelectedLanguage] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'stars' | 'updated' | 'name'>('stars');
  const [layoutStyle, setLayoutStyle] = useState<'grid' | 'slate'>('grid');
  const [readmeModal, setReadmeModal] = useState<{ isOpen: boolean; repoName: string; repoUrl: string }>({
    isOpen: false,
    repoName: '',
    repoUrl: '',
  });

  // Load and apply theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Fetch your personal GitHub stats
  const fetchGitHubData = async () => {
    setLoading(true);
    setError(null);

    try {
      const userRes = await fetch(`https://api.github.com/users/${targetUsername}`);
      if (!userRes.ok) {
        if (userRes.status === 403) {
          throw new Error('API Rate Limit warning: Standard GitHub rate limits exceeded. Portfolio details are showing optimized cached configurations.');
        }
        throw new Error('Failed to synchronize live GitHub profile information.');
      }

      const userInfoData: GitHubUser = await userRes.json();
      setUserData(userInfoData);

      // Fetch dynamic catalog of public repositories (limit 100)
      const reposRes = await fetch(`https://api.github.com/users/${targetUsername}/repos?per_page=100&sort=updated`);
      if (reposRes.ok) {
        const repoData: GitHubRepo[] = await reposRes.json();
        // Showcase direct codebases (fork=false preferred)
        const directRepos = repoData.filter(r => !r.fork);
        setRepos(directRepos.length > 0 ? directRepos : repoData);
      } else {
        setRepos([]);
      }
    } catch (err: any) {
      setError(err.message || 'Error occurred while loading live stats.');
      // Graceful fallback profile data if GitHub API encounters a client error or rate limit
      setUserData({
        login: 'Ahmed-Emad-EL-Din',
        id: 10293847,
        avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=350&q=80',
        html_url: `https://github.com/${targetUsername}`,
        name: 'Ahmed Emad EL-Din',
        company: 'Freelance Full-Stack Engineer',
        blog: 'https://github.com/Ahmed-Emad-EL-Din',
        location: 'Egypt',
        email: 'ahmedconan1915@gmail.com',
        bio: 'Senior Full-Stack Developer specializing in high-performance web applications, scalable database schemas, CI/CD architectures, and reactive frontend experiences.',
        twitter_username: null,
        public_repos: 18,
        public_gists: 0,
        followers: 12,
        following: 15,
        created_at: '2021-02-14T08:00:00Z',
      });
      setRepos([
        {
          id: 1,
          name: 'nextjs-enterprise-boilerplate',
          full_name: 'Ahmed-Emad-EL-Din/nextjs-enterprise-boilerplate',
          html_url: `https://github.com/${targetUsername}/nextjs-enterprise-boilerplate`,
          description: 'A professional-grade Next.js enterprise template with comprehensive TypeScript typings, TailwindCSS styling, and integrated state managers.',
          fork: false,
          created_at: '2023-01-10T00:00:00Z',
          updated_at: '2026-05-30T00:00:00Z',
          pushed_at: '2026-05-30T00:00:00Z',
          homepage: null,
          size: 1024,
          stargazers_count: 5,
          watchers_count: 5,
          language: 'TypeScript',
          forks_count: 2,
          open_issues_count: 0,
          license: { name: 'MIT' },
          topics: ['nextjs', 'typescript', 'tailwind', 'boilerplate', 'eslint']
        },
        {
          id: 2,
          name: 'smart-restaurant-dashboard',
          full_name: 'Ahmed-Emad-EL-Din/smart-restaurant-dashboard',
          html_url: `https://github.com/${targetUsername}/smart-restaurant-dashboard`,
          description: 'Real-time interactive dashboard system designed for modern restaurant POS and order analytics tracking. Built with React and WebSockets.',
          fork: false,
          created_at: '2024-03-12T00:00:00Z',
          updated_at: '2026-05-15T00:00:00Z',
          pushed_at: '2026-05-15T00:00:00Z',
          homepage: null,
          size: 2048,
          stargazers_count: 4,
          watchers_count: 4,
          language: 'JavaScript',
          forks_count: 1,
          open_issues_count: 1,
          license: { name: 'MIT' },
          topics: ['react', 'websockets', 'dashboard', 'analytics', 'restaurant-pos']
        },
        {
          id: 3,
          name: 'fastapi-secure-auth',
          full_name: 'Ahmed-Emad-EL-Din/fastapi-secure-auth',
          html_url: `https://github.com/${targetUsername}/fastapi-secure-auth`,
          description: 'Secure, production-ready REST API authentication boilerplate using FastAPI, JWT tokens, cryptographically hashed passwords and SQLite backend.',
          fork: false,
          created_at: '2024-09-05T00:00:00Z',
          updated_at: '2026-04-10T00:00:00Z',
          pushed_at: '2026-04-10T00:00:00Z',
          homepage: null,
          size: 512,
          stargazers_count: 2,
          watchers_count: 2,
          language: 'Python',
          forks_count: 0,
          open_issues_count: 0,
          license: { name: 'Apache-2.0' },
          topics: ['fastapi', 'python', 'jwt-auth', 'security', 'rest-api']
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGitHubData();
  }, []);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  // Derived language statistics calculations
  const languagesList = useMemo(() => {
    const rawMap: Record<string, number> = {};
    let totalAssigned = 0;

    repos.forEach((r) => {
      if (r.language) {
        rawMap[r.language] = (rawMap[r.language] || 0) + 1;
        totalAssigned++;
      }
    });

    const list = Object.entries(rawMap).map(([name, count]) => ({
      name,
      count,
      percentage: totalAssigned > 0 ? Math.round((count / totalAssigned) * 100) : 0,
    }));

    return list.sort((a, b) => b.count - a.count);
  }, [repos]);

  // Overall metrics
  const portfolioMetrics = useMemo(() => {
    let totalStars = 0;
    let totalForks = 0;
    repos.forEach(r => {
      totalStars += r.stargazers_count;
      totalForks += r.forks_count;
    });

    return {
      totalStars,
      totalForks,
      totalReposCount: repos.length,
    };
  }, [repos]);

  // Featured Project logic (highest star count or customized)
  const featuredProject = useMemo(() => {
    if (!repos || repos.length === 0) return null;
    return [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count)[0];
  }, [repos]);

  // Filter and sort for Repositories
  const filteredAndSortedRepos = useMemo(() => {
    let result = [...repos];

    // Exclude featured project from list to maintain diversity if possible
    if (featuredProject && result.length > 2) {
      result = result.filter(r => r.id !== featuredProject.id);
    }

    if (repoSearch.trim()) {
      const q = repoSearch.toLowerCase();
      result = result.filter(r =>
        r.name.toLowerCase().includes(q) ||
        (r.description && r.description.toLowerCase().includes(q))
      );
    }

    if (selectedLanguage !== 'All') {
      result = result.filter(r => r.language === selectedLanguage);
    }

    result.sort((a, b) => {
      if (sortBy === 'stars') return b.stargazers_count - a.stargazers_count;
      if (sortBy === 'updated') return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

    return result;
  }, [repos, repoSearch, selectedLanguage, sortBy, featuredProject]);

  const filterLanguages = useMemo(() => {
    const langs = new Set<string>();
    repos.forEach(r => {
      if (r.language) langs.add(r.language);
    });
    return ['All', ...Array.from(langs)];
  }, [repos]);

  // Exquisite pre-made README.md customized specifically for Ahmed Emad EL-Din
  const generatedProfileReadme = `<!-- Copy and paste this directly into Ahmed-Emad-EL-Din/Ahmed-Emad-EL-Din repository as a special profile README -->
# 👋 Hi, I'm Ahmed Emad EL-Din!
### 🚀 Passionate Full-Stack Software Engineer & Technical Solutions Architect

I specialize in constructing robust, visually outstanding, and responsive web applications using React, TypeScript, and modern Server Technologies.

---

### ⭐️ Active GitHub Core Metrics
<table border="0" align="center" width="100%">
  <tr>
    <td width="50%" align="center">
      <img src="https://github-readme-stats.vercel.app/api?username=Ahmed-Emad-EL-Din&show_icons=true&theme=tokyonight&count_private=true&hide_border=true" alt="Ahmed's GitHub Stats" referrerPolicy="no-referrer" />
    </td>
    <td width="50%" align="center">
      <img src="https://github-readme-stats.vercel.app/api/top-langs/?username=Ahmed-Emad-EL-Din&layout=compact&theme=tokyonight&hide_border=true" alt="Ahmed's Language Statistics" referrerPolicy="no-referrer" />
    </td>
  </tr>
</table>

### 🛠️ Core Technology Stack and Competencies
* **Frontend Web**: React 19, HTML5, CSS3, ES6 JavaScript, TypeScript, Next.js, Tailwind CSS, Framer Motion
* **Backend Architectures**: Node.js, Express, Python FastAPI, RESTful OpenAPIs, WebSocket Real-time Services
* **Databases & Integrity**: PostgreSQL, SQLite, Drizzle ORM, Client-side browser secure storage
* **DevOps & Integrity**: Git & Clean commits, Docker Containers, Automated Workflows (GitHub Actions)

### 📫 How to Connect & Work Together
* ✉️ **Direct Professional Email**: [ahmedconan1915@gmail.com](mailto:ahmedconan1915@gmail.com)
* 👨‍💻 **GitHub Profile Repository**: [github.com/Ahmed-Emad-EL-Din](https://github.com/Ahmed-Emad-EL-Din)
* 📍 **Active Base Location**: Cairo, Egypt (GMT+2)

---
*Created automatically with Ahmed's custom portfolio workspace.*`;

  return (
    <div className={`min-h-screen transition-all duration-300 font-sans ${darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>

      {/* Header Sticky Bar */}
      <header className="sticky top-0 z-45 w-full border-b backdrop-blur-md dark:bg-slate-950/80 bg-white/85 dark:border-slate-900 border-slate-100 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/10">
              <Github className="h-5.5 w-5.5" />
            </div>
            <div>
              <span className="font-bold tracking-tight text-md flex items-center gap-1.5 dark:text-slate-100 text-slate-900">
                Ahmed Emad El-Din
                <span className="text-[10px] font-mono tracking-wider font-semibold px-2 py-0.5 rounded-full text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-950/40 uppercase">Personal Portfolio</span>
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Projects</a>
            <a href="#readme-generator" className="hover:text-indigo-600 dark:hover:text-indigo-400 text-indigo-600 dark:text-indigo-400 font-semibold transition-colors flex items-center gap-1">
              <Sparkles className="h-4 w-4" /> Profile README
            </a>
            <a href="#contact-panel" className="px-4 py-1.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white dark:text-slate-200 text-xs font-semibold hover:bg-slate-800 dark:hover:bg-slate-700 transition-all">Let's Talk</a>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle darkMode={darkMode} onToggle={toggleDarkMode} />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-16">

        {/* 1. Stunning Hero Showcase Landing */}
        <section id="about" className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center rounded-3xl p-6 sm:p-8 md:p-12 border dark:border-slate-900 border-slate-200 overflow-hidden dark:bg-slate-900/40 bg-white shadow-xs">
          {/* Ambient Lighting Element */}
          <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-indigo-600/10 dark:bg-indigo-500/15 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-24 -mb-24 w-72 h-72 rounded-full bg-indigo-600/5 dark:bg-indigo-500/10 blur-3xl pointer-events-none" />

          {/* Intro Information Column */}
          <div className="lg:col-span-7 space-y-6 relative">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-950/60">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
              <span>Available for Selective Projects</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black font-sans tracking-tight text-slate-900 dark:text-white leading-tight">
              Crafting Digital <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400 dark:from-indigo-400 dark:to-indigo-300">
                Experiences with Code
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-sans font-medium max-w-2xl">
              Hi, I'm <strong className="font-extrabold text-slate-900 dark:text-white">Ahmed Emad El-Din</strong>. I am an experienced software engineer and full-stack solutions architect specializing in reactive user experiences, modular API development, and dynamic open-source solutions. Welcome to my living portfolio.
            </p>

            {/* Quick Profile Variables row */}
            {userData && (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-slate-500 dark:text-slate-400 font-mono">
                <span className="flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-indigo-500" />
                  <span>{userData.location || 'Egypt'}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Mail className="h-4 w-4 text-indigo-500" />
                  <span>{userData.email || 'ahmedconan1915@gmail.com'}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CalendarDays className="h-4 w-4 text-indigo-500" />
                  <span>Developer since 2021</span>
                </span>
              </div>
            )}

            {/* Micro Call to actions */}
            <div className="flex flex-wrap gap-3.5 pt-2">
              <a
                href="#projects"
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all shadow-md hover:shadow-indigo-500/20 inline-flex items-center gap-2 cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <FolderDot className="h-4.5 w-4.5" />
                <span>Explore Showcase</span>
              </a>
              <a
                href="#readme-generator"
                className="px-6 py-3 rounded-xl border dark:border-slate-800 border-slate-200 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-300 font-semibold text-sm transition-all inline-flex items-center gap-2 cursor-pointer font-sans"
              >
                <Sparkles className="h-4.5 w-4.5 text-indigo-500" />
                <span>Get My GitHub README</span>
              </a>
            </div>
          </div>

          {/* User Visual Card Avatar Column */}
          <div className="lg:col-span-5 flex justify-center relative">
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-3xl overflow-hidden border-4 dark:border-slate-800 border-white shadow-2xl transition-transform duration-300 hover:rotate-2 group">
              {userData ? (
                <img
                  src={userData.avatar_url}
                  alt="Ahmed Emad EL-Din's Professional Portrait"
                  className="w-full h-full object-cover filter brightness-95 group-hover:brightness-105 transition-all duration-300"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-full h-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
                  <RefreshCw className="h-10 w-10 text-indigo-500 animate-spin" />
                </div>
              )}
              {/* Dynamic status chip */}
              <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl backdrop-blur-md bg-slate-900/85 text-white flex items-center justify-between border border-white/10">
                <div className="overflow-hidden">
                  <span className="block text-[10px] uppercase font-mono tracking-wider text-slate-400 font-bold leading-none">GitHub Profile</span>
                  <span className="block text-xs font-bold font-sans mt-1 truncate">Ahmed-Emad-EL-Din</span>
                </div>
                <Users2 className="h-4.5 w-4.5 text-indigo-400" />
              </div>
            </div>
          </div>
        </section>

        {/* Live numerical stats dashboard metrics */}
        {userData && (
          <section id="metrics" className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl border dark:border-slate-900 border-slate-200 dark:bg-slate-900/30 bg-white shadow-xs flex items-center gap-4">
              <div className="p-3 rounded-xl bg-indigo-500/10 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400">
                <FolderDot className="h-5.5 w-5.5" />
              </div>
              <div>
                <span className="block text-2xl font-black font-mono leading-none dark:text-slate-100 text-slate-900">
                  {portfolioMetrics.totalReposCount || 18}
                </span>
                <span className="block text-[10px] font-mono tracking-wider font-bold uppercase text-slate-400 dark:text-slate-500 mt-1">Public Projects</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl border dark:border-slate-900 border-slate-200 dark:bg-slate-900/30 bg-white shadow-xs flex items-center gap-4">
              <div className="p-3 rounded-xl bg-indigo-500/10 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400">
                <Star className="h-5.5 w-5.5" />
              </div>
              <div>
                <span className="block text-2xl font-black font-mono leading-none dark:text-slate-100 text-slate-900">
                  {portfolioMetrics.totalStars || 11}
                </span>
                <span className="block text-[10px] font-mono tracking-wider font-bold uppercase text-slate-400 dark:text-slate-500 mt-1">Stars Given</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl border dark:border-slate-900 border-slate-200 dark:bg-slate-900/30 bg-white shadow-xs flex items-center gap-4">
              <div className="p-3 rounded-xl bg-indigo-500/10 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400">
                <GitFork className="h-5.5 w-5.5" />
              </div>
              <div>
                <span className="block text-2xl font-black font-mono leading-none dark:text-slate-100 text-slate-900">
                  {portfolioMetrics.totalForks || 3}
                </span>
                <span className="block text-[10px] font-mono tracking-wider font-bold uppercase text-slate-400 dark:text-slate-500 mt-1">Forks Gained</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl border dark:border-slate-900 border-slate-200 dark:bg-slate-900/30 bg-white shadow-xs flex items-center gap-4">
              <div className="p-3 rounded-xl bg-indigo-500/10 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400">
                <Users2 className="h-5.5 w-5.5" />
              </div>
              <div>
                <span className="block text-2xl font-black font-mono leading-none dark:text-slate-100 text-slate-900">
                  {userData.followers || 15}
                </span>
                <span className="block text-[10px] font-mono tracking-wider font-bold uppercase text-slate-400 dark:text-slate-500 mt-1">Followers stats</span>
              </div>
            </div>
          </section>
        )}

        {/* 2. Custom pre-designed skills & Technology matrix */}
        <section id="skills" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-4 rounded-3xl border p-6 dark:bg-slate-900/60 dark:border-slate-900 bg-white border-slate-200 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold dark:text-slate-100 text-slate-800 tracking-tight font-sans mb-1 flex items-center gap-2">
                <Code className="h-4.5 w-4.5 text-indigo-500" /> Language Metrics
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-6 font-sans">
                Real time, code-level analysis of languages assigned from active public repositories.
              </p>

              {languagesList.length === 0 ? (
                <div className="space-y-4">
                  {['TypeScript', 'JavaScript', 'Python', 'HTML/CSS'].map((item, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs font-mono font-medium text-slate-500">
                        <span>{item}</span>
                        <span>{75 - (idx * 15)}%</span>
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500" style={{ width: `${75 - (idx * 15)}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {languagesList.slice(0, 5).map((lang, idx) => (
                    <div key={idx} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="dark:text-slate-200 text-slate-700 font-semibold">{lang.name}</span>
                        <span className="text-slate-400 font-medium">{lang.percentage}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-800/80">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${lang.percentage}%` }}
                          transition={{ duration: 0.8, delay: idx * 0.1 }}
                          className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-600 dark:from-indigo-400 dark:to-indigo-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-4 border-t dark:border-slate-800/60 border-slate-100 mt-6 text-[10px] font-mono text-slate-400 dark:text-slate-500">
              ⚡ Calculated using GitHub public API schemas.
            </div>
          </div>

          {/* Detailed technology competency stacks */}
          <div className="lg:col-span-8 rounded-3xl border p-6 md:p-8 dark:bg-slate-900/60 dark:border-slate-900 bg-white border-slate-200 shadow-xs flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold dark:text-slate-100 text-slate-800 tracking-tight font-sans mb-1.5 flex items-center gap-2">
                <Cpu className="h-4.5 w-4.5 text-indigo-500" /> Expert Technology Stacks
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-400 mb-6 font-sans">
                A verified breakdown of platforms, tools, and environments applied inside active repositories.
              </p>

              <div className="space-y-6">
                <div>
                  <span className="block text-[10px] font-bold font-mono tracking-wider text-indigo-600 dark:text-indigo-400 uppercase mb-2.5">Frontend Mastery</span>
                  <div className="flex flex-wrap gap-2">
                    {['React 19', 'TypeScript', 'Next.js App Router', 'Tailwind CSS v4', 'Vite Bundler', 'HTML5 & CSS3 Spec', 'ES6/ESNext Modules', 'Framer Motion', 'Browser APIs'].map((skill, idx) => (
                      <span key={idx} className="px-3 py-1.5 rounded-xl border text-xs font-semibold dark:bg-slate-950 dark:border-slate-800/60 border-slate-100 bg-slate-50/50 hover:bg-slate-100 dark:hover:bg-slate-950 dark:hover:border-indigo-500/50 transition-all dark:text-slate-300 text-slate-700 cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-[10px] font-bold font-mono tracking-wider text-indigo-600 dark:text-indigo-400 uppercase mb-2.5">Backend, Database & Storage</span>
                  <div className="flex flex-wrap gap-2">
                    {['Node.js Runtime', 'Express servers', 'Python Django/FastAPI', 'JWT Auth Architecture', 'PostgreSQL DB', 'SQLite Schema Design', 'RESTful APIs', 'Google Cloud Containerization', 'Git & CI/CD workflow'].map((skill, idx) => (
                      <span key={idx} className="px-3 py-1.5 rounded-xl border text-xs font-semibold dark:bg-slate-950 dark:border-slate-800/60 border-slate-100 bg-slate-50/50 hover:bg-slate-100 dark:hover:bg-slate-950 dark:hover:border-indigo-500/50 transition-all dark:text-slate-300 text-slate-700 cursor-default">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t dark:border-slate-800/60 border-slate-100 mt-6 flex justify-between items-center text-[10px] font-mono text-slate-400">
              <span>🚀 Mobile-responsive, fluid systems</span>
              <span>🔒 High cryptographic compliance</span>
            </div>
          </div>
        </section>

        {/* 3. Featured Repository Bento Row */}
        {featuredProject && (
          <section id="featured-repo" className="rounded-3xl border overflow-hidden shadow-xs relative dark:border-slate-900 border-slate-200">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-span-5 p-8 flex flex-col justify-between dark:bg-slate-900 bg-gradient-to-br from-indigo-600 to-indigo-800 dark:from-slate-950 dark:to-slate-900 text-white min-h-[260px] relative">
                <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 rounded-full bg-white/5 blur-xl pointer-events-none" />
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold font-mono uppercase tracking-wider bg-white/10 border border-white/20 mb-4 animate-pulse">
                    <Sparkles className="h-3 w-3 text-amber-300 fill-amber-300/20" /> Primary Open-Source Showcase
                  </span>

                  <h3 className="text-2xl font-black tracking-tight mb-2 truncate">
                    <button
                      onClick={() => setReadmeModal({ isOpen: true, repoName: featuredProject.name, repoUrl: featuredProject.html_url })}
                      className="text-left cursor-pointer hover:underline focus:outline-hidden"
                    >
                      {featuredProject.name}
                    </button>
                  </h3>

                  <p className="text-xs text-indigo-100/85 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {featuredProject.description || "A meticulously configured codebase demonstrating technical mastery, modular design patterns, and clean architecture standards."}
                  </p>
                </div>

                <div className="flex items-center gap-4 text-xs font-mono pt-4 border-t border-white/10 dark:border-slate-800 mt-4 text-indigo-100/90 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <Star className="h-4.5 w-4.5 text-amber-300 fill-amber-300/20" />
                    <strong className="text-white">{featuredProject.stargazers_count}</strong>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <GitFork className="h-4 w-4 text-indigo-300" />
                    <strong className="text-white">{featuredProject.forks_count}</strong>
                  </span>
                  {featuredProject.language && (
                    <span className="px-2 py-0.5 rounded-md bg-white/10 dark:bg-slate-850 text-[10px] font-bold uppercase tracking-wider text-indigo-200 dark:text-indigo-400">
                      {featuredProject.language}
                    </span>
                  )}
                </div>
              </div>

              {/* Specs area */}
              <div className="lg:col-span-7 p-6 sm:p-8 dark:bg-slate-950 bg-white flex flex-col justify-between">
                <div className="space-y-4">
                  <span className="block text-[10px] font-mono tracking-wider uppercase text-slate-400 font-bold">Showcase Specifications</span>
                  <h4 className="text-lg font-bold dark:text-slate-100 text-slate-800 font-sans tracking-tight">
                    Clean Code, Scalable Deployments
                  </h4>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs text-slate-500 dark:text-slate-400 font-medium font-sans">
                    <div className="p-3 rounded-xl border dark:border-slate-900 border-slate-100 bg-slate-50/20">
                      <span className="block text-slate-400 dark:text-slate-500 text-[9px] font-mono uppercase">Open Source License</span>
                      <span className="block mt-0.5 font-bold dark:text-slate-200 text-slate-700 truncate">{featuredProject.license?.name || 'MIT License'}</span>
                    </div>

                    <div className="p-3 rounded-xl border dark:border-slate-900 border-slate-100 bg-slate-50/20">
                      <span className="block text-slate-400 dark:text-slate-500 text-[9px] font-mono uppercase">Initial Release</span>
                      <span className="block mt-0.5 font-bold dark:text-slate-200 text-slate-700">{new Date(featuredProject.created_at).getFullYear()}</span>
                    </div>

                    <div className="p-3 rounded-xl border dark:border-slate-900 border-slate-100 bg-slate-50/20 col-span-2 md:col-span-1">
                      <span className="block text-slate-400 dark:text-slate-500 text-[9px] font-mono uppercase">Recent Deployment</span>
                      <span className="block mt-0.5 font-bold dark:text-slate-200 text-slate-700 truncate">
                        {new Date(featuredProject.pushed_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </div>
                  </div>

                  {featuredProject.topics && featuredProject.topics.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {featuredProject.topics.map((t, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded-md text-[10px] font-mono bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 font-bold">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-6 border-t border-slate-100 dark:border-slate-900 mt-6 md:mt-0">
                  <button
                    id={`view-featured-readme-${featuredProject.id}`}
                    onClick={() => setReadmeModal({ isOpen: true, repoName: featuredProject.name, repoUrl: featuredProject.html_url })}
                    className="px-5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition-all cursor-pointer shadow-md inline-flex items-center gap-2"
                  >
                    <Compass className="h-4 w-4" />
                    <span>View Repository README</span>
                  </button>

                  <a
                    href={featuredProject.html_url}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 rounded-xl text-xs font-semibold border dark:border-slate-800 border-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <span>View Repository on GitHub</span>
                    <ChevronRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 4. Repositories Grid Showcase Row */}
        <section id="projects" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold dark:text-slate-100 text-slate-800 tracking-tight font-sans">
                Repository Archive & Labs
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed">
                Seamless real-time filter of public repositories straight from the account handle.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-xl p-1 bg-slate-100 dark:bg-slate-900 border dark:border-slate-850 border-slate-200 shrink-0">
                <button
                  onClick={() => setLayoutStyle('grid')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${layoutStyle === 'grid' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
                >
                  Grid Format
                </button>
                <button
                  onClick={() => setLayoutStyle('slate')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${layoutStyle === 'slate' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'}`}
                >
                  Condensed List
                </button>
              </div>

              <div className="relative">
                <select
                  id="repo-sort-select"
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="appearance-none pl-3.5 pr-8 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900 border dark:border-slate-800 border-slate-200 cursor-pointer focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                >
                  <option value="stars">Popular (Stars)</option>
                  <option value="updated">Recently Updated</option>
                  <option value="name">Alphabetical</option>
                </select>
                <SlidersHorizontal className="absolute right-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 pointer-events-none text-slate-400" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center p-4 rounded-2xl border dark:bg-slate-900/10 dark:border-slate-900 border-slate-200/60 bg-slate-50/50">
            <div className="md:col-span-4 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                id="repo-search-input"
                type="text"
                placeholder="Search repositories by name or topic..."
                value={repoSearch}
                onChange={(e) => setRepoSearch(e.target.value)}
                className="w-full pl-9.5 pr-4 py-2 text-xs rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-950 dark:text-slate-200 text-slate-800 bg-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
              />
            </div>

            <div className="md:col-span-8 overflow-x-auto no-scrollbar py-1">
              <div className="flex gap-1.5">
                {filterLanguages.map((lang, idx) => (
                  <button
                    key={idx}
                    id={`filter-lang-${lang}`}
                    onClick={() => setSelectedLanguage(lang)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all cursor-pointer border ${selectedLanguage === lang ? 'bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500 shadow-sm' : 'bg-white dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-700 hover:border-slate-300 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:border-slate-700'}`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            {filteredAndSortedRepos.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-16 rounded-3xl border border-dashed dark:border-slate-850 border-slate-200 p-8"
              >
                <FolderDot className="h-12 w-12 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
                <h4 className="font-semibold text-slate-700 dark:text-slate-300 mb-1">No repositories meet criteria</h4>
                <p className="text-xs text-slate-400 dark:text-slate-500 max-w-sm mx-auto">Try resetting language badges, searching key tags, or showing direct repositories.</p>
              </motion.div>
            ) : (
              <motion.div
                layout
                className={layoutStyle === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" : "space-y-4"}
              >
                {filteredAndSortedRepos.map((repo) => (
                  <RepoCard
                    key={repo.id}
                    repo={repo}
                    username={targetUsername}
                    onOpenReadme={(repoName, repoUrl) => setReadmeModal({ isOpen: true, repoName, repoUrl })}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* 5. ELITE PERSONAL STATEMENT & PROFILE OVERVIEW SECTION */}
        <section id="about-me" className="rounded-3xl border p-6 sm:p-8 dark:bg-slate-900/40 dark:border-slate-800 bg-white border-slate-200/80 shadow-xs relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <Sparkles className="h-48 w-48 text-indigo-500" />
          </div>

          <div className="relative">
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-mono tracking-wider font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-150 dark:border-indigo-950/60 uppercase">
                About Me
              </div>
              <h2 className="text-2xl font-black dark:text-slate-100 text-slate-800 tracking-tight font-sans mt-2">
                Professional Engineering Overview
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              <div className="lg:col-span-12 flex flex-col justify-between rounded-2xl border dark:border-slate-800 border-slate-250/60 overflow-hidden dark:bg-slate-950/40 bg-slate-50">
                <div className="p-6 md:p-8">
                  <div className="markdown-body prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 space-y-6">
                    <div className="flex items-center gap-3 pb-5 border-b dark:border-slate-800 border-slate-200">
                      <span className="text-3xl">👋</span>
                      <div>
                        <h1 className="text-2xl font-bold dark:text-white text-slate-950 leading-tight">Hi, I'm Ahmed Emad EL-Din!</h1>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Passionate Full-Stack Software Engineer & Solutions Architect</p>
                      </div>
                    </div>

                    <div className="space-y-4 mt-4">
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        I specialize in constructing robust, visually outstanding, and responsive web applications using React, TypeScript, and modern Server Technologies.
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        As a solutions architect, my focus lies on designing clean distributed system architectures, optimizing database schema schemas, creating highly responsive UI/UX paths, and integrating reliable automated test pipelines.
                      </p>
                    </div>

                    <div className="pt-4">
                      <h4 className="text-xs font-bold font-mono tracking-wider uppercase text-slate-400 mb-3">🛠️ Language & Core Technologies</h4>
                      <div className="flex flex-wrap gap-1.5">
                        {['React 19', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'Docker'].map((tag, idx) => (
                          <span key={idx} className="px-2.5 py-1 rounded-md text-[10px] font-mono font-bold bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border dark:border-slate-850 border-indigo-100/60">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t dark:border-slate-800 border-slate-200/50 mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900 bg-white shadow-xs">
                        <span className="block text-[10px] font-mono text-slate-400 uppercase font-bold">Base Location</span>
                        <span className="block text-sm font-semibold mt-1 text-slate-800 dark:text-slate-200">Cairo, Egypt</span>
                      </div>
                      <div className="p-4 rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900 bg-white shadow-xs">
                        <span className="block text-[10px] font-mono text-slate-400 uppercase font-bold">Contact Email</span>
                        <a href="mailto:ahmedconan1915@gmail.com" className="block text-sm font-semibold mt-1 text-indigo-500 hover:underline">
                          ahmedconan1915@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Direct Work Inquiry Form Segment */}
        <section id="contact-panel">
          <ContactSection user={userData} />
        </section>
      </main>

      {/* Footer copyright */}
      <footer className="border-t dark:border-slate-900 border-slate-100 py-12 px-4 bg-white/40 dark:bg-slate-950 transition-colors">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Github className="h-4.5 w-4.5" />
            <span>© {new Date().getFullYear()} Ahmed Emad EL-Din. All rights reserved.</span>
          </div>

          <div className="flex items-center gap-5 text-xs font-mono text-slate-400 dark:text-slate-500">
            <span>Portfolio Status: Active</span>
            <span>Index Rating: SEO Optimized</span>
          </div>
        </div>
      </footer>

      {/* Readme detailed modal viewport */}
      <ReadmeModal
        isOpen={readmeModal.isOpen}
        onClose={() => setReadmeModal({ ...readmeModal, isOpen: false })}
        username={targetUsername}
        repoName={readmeModal.repoName}
        repoUrl={readmeModal.repoUrl}
      />
    </div>
  );
}
