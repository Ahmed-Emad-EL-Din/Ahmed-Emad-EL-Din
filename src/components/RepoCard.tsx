import { Star, ForkKnife, ShieldAlert, Eye, Calendar, BookOpen, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { GitHubRepo } from '../types';

interface RepoCardProps {
  repo: GitHubRepo;
  username: string;
  onOpenReadme: (repoName: string, repoUrl: string) => void;
}

// Map languages to standard branding hex colors
const languageColorMap: Record<string, string> = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572A5',
  Java: '#b07219',
  Go: '#00ADD8',
  Rust: '#deb887',
  C: '#555555',
  'C++': '#f34b7d',
  'C#': '#178600',
  Ruby: '#701516',
  PHP: '#4F5D95',
  Shell: '#89e051',
  Vue: '#41b883',
  Angular: '#dd0031',
  Svelte: '#ff3e00',
  Dart: '#00B4AB',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
};

export default function RepoCard({ repo, username, onOpenReadme }: RepoCardProps) {
  const langColor = repo.language ? (languageColorMap[repo.language] || '#94a3b8') : '#94a3b8';

  const formattedDate = new Date(repo.updated_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -5 }}
      className="flex flex-col h-full rounded-2xl border transition-all duration-300 shadow-xs hover:shadow-lg relative overflow-hidden group
        dark:bg-slate-900 dark:border-slate-800 dark:hover:border-slate-700
        bg-white border-slate-200 hover:border-slate-300"
    >
      {/* Visual Accent Bar */}
      <div
        className="absolute top-0 left-0 right-0 h-1.5 opacity-80 group-hover:opacity-100 transition-opacity"
        style={{ backgroundColor: langColor }}
      />

      <div className="p-6 flex-1 flex flex-col justify-between mt-1">
        {/* Header containing name and link */}
        <div>
          <div className="flex items-start justify-between gap-3 mb-2.5">
            <h3 className="font-sans font-semibold text-lg hover:text-indigo-600 dark:hover:text-indigo-400 text-slate-900 dark:text-slate-50 transition-colors line-clamp-1">
              <button
                onClick={() => onOpenReadme(repo.name, repo.html_url)}
                className="text-left cursor-pointer focus:outline-hidden"
              >
                {repo.name}
              </button>
            </h3>

            <div className="flex gap-1.5 shrink-0 opacity-80 group-hover:opacity-100 transition-opacity">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-lg border dark:border-slate-800 border-slate-200 dark:hover:bg-slate-800 hover:bg-slate-100 text-slate-500 dark:text-slate-400 transition-all cursor-pointer"
                title="Open Core Repository on GitHub"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-3 mb-4 leading-relaxed h-[63px]">
            {repo.description || (
              <span className="italic text-slate-400 dark:text-slate-500">No description provided for this repository. Click View Readme below to look for details.</span>
            )}
          </p>

          {/* User Topics */}
          {repo.topics && repo.topics.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-4 max-h-[58px] overflow-hidden">
              {repo.topics.slice(0, 4).map((topic, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded-md text-[10px] font-mono tracking-wide bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-semibold"
                >
                  {topic}
                </span>
              ))}
              {repo.topics.length > 4 && (
                <span className="text-[10px] text-slate-400 dark:text-slate-500 self-center font-mono">
                  +{repo.topics.length - 4} more
                </span>
              )}
            </div>
          )}
        </div>

        {/* Bottom Metadata Block */}
        <div className="pt-4 border-t dark:border-slate-800 border-slate-100 mt-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-slate-400 mb-3.5">
            {/* Primary Language */}
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: langColor }} />
              <span className="font-medium">{repo.language || 'Documentation'}</span>
            </div>

            {/* Date updated */}
            <div className="flex items-center gap-1 text-[11px]">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              <span>{formattedDate}</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            {/* Stats list */}
            <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 font-mono">
              <span className="flex items-center gap-1" title={`${repo.stargazers_count} stargazers`}>
                <Star className="h-4 w-4 text-amber-500 fill-amber-500/20" />
                <span>{repo.stargazers_count}</span>
              </span>

              <span className="flex items-center gap-1" title={`${repo.forks_count} forks`}>
                <ForkKnife className="h-3.5 w-3.5 text-indigo-400" />
                <span>{repo.forks_count}</span>
              </span>

              {repo.open_issues_count > 0 && (
                <span className="flex items-center gap-1 text-rose-500/80" title={`${repo.open_issues_count} open issues`}>
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>{repo.open_issues_count}</span>
                </span>
              )}
            </div>

            {/* View Documentation Button */}
            <button
              id={`view-readme-${repo.id}`}
              onClick={() => onOpenReadme(repo.name, repo.html_url)}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer shadow-xs focus:ring-2 focus:ring-offset-2
                dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-indigo-400 dark:border-slate-700 dark:focus:ring-indigo-400
                bg-slate-100 hover:bg-slate-200 text-indigo-600 border border-slate-200/50 focus:ring-indigo-500"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Readme</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
