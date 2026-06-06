import { useEffect, useState } from 'react';
import { X, BookOpen, AlertCircle, Loader2, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';

interface ReadmeModalProps {
  isOpen: boolean;
  onClose: () => void;
  username: string;
  repoName: string;
  repoUrl: string;
}

export default function ReadmeModal({ isOpen, onClose, username, repoName, repoUrl }: ReadmeModalProps) {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const fetchReadme = async () => {
      setLoading(true);
      setError(null);
      setContent('');

      // Try main then fallback to master
      const branches = ['main', 'master', 'develop'];
      let fetched = false;

      for (const branch of branches) {
        try {
          const res = await fetch(`https://raw.githubusercontent.com/${username}/${repoName}/${branch}/README.md`);
          if (res.ok) {
            const text = await res.text();
            setContent(text);
            fetched = true;
            break;
          }
        } catch (e) {
          // ignore and retry with fallback
        }
      }

      if (!fetched) {
        setError('README file could not be fetched automatically. It might not exist in the default branches (main, master, develop) or the repository could be private.');
      }
      setLoading(false);
    };

    fetchReadme();
  }, [isOpen, username, repoName]);

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Keyboard listener for ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-xs cursor-alias"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.4 }}
            className="relative w-full max-w-4xl h-[85vh] flex flex-col rounded-2xl border shadow-2xl overflow-hidden
              dark:bg-slate-900 dark:border-slate-800 bg-white border-slate-200"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b shrink-0 dark:border-slate-800 border-slate-200 dark:bg-slate-900/50 bg-slate-50/50 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400">
                  <BookOpen className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="modal-repo-name" className="font-sans font-semibold text-lg dark:text-slate-100 text-slate-800 leading-tight">
                    {repoName}
                  </h3>
                  <p className="text-xs font-mono text-slate-400 dark:text-slate-500 mt-0.5">
                    {username}/{repoName}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl border dark:border-slate-800 border-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors flex items-center justify-center gap-1 text-sm font-medium"
                >
                  <span className="sr-only sm:not-sr-only">GitHub</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  id="modal-close-btn"
                  onClick={onClose}
                  className="p-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/30 text-slate-400 hover:text-red-500 dark:hover:text-red-400 transition-all cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 dark:bg-slate-950 bg-slate-50">
              {loading && (
                <div className="flex flex-col items-center justify-center h-full gap-4 py-12">
                  <Loader2 className="h-10 w-10 text-indigo-500 animate-spin" />
                  <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Fetching README.md contents...</p>
                </div>
              )}

              {error && (
                <div className="flex flex-col items-center justify-center h-full max-w-md mx-auto text-center py-12">
                  <div className="p-4 rounded-full bg-amber-50 dark:bg-amber-950/20 text-amber-500 dark:text-amber-400 mb-4">
                    <AlertCircle className="h-10 w-10" />
                  </div>
                  <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Notice</h4>
                  <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">{error}</p>
                  <a
                    href={repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-semibold shadow-md transition-all inline-flex items-center gap-2"
                  >
                    View Repository on GitHub <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              )}

              {!loading && !error && content && (
                <div className="markdown-body prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300">
                  <Markdown
                    components={{
                      h1: ({ children }) => (
                        <h1 className="text-3xl font-bold font-sans tracking-tight text-slate-900 dark:text-slate-50 mt-6 mb-4 pb-2 border-b border-slate-200 dark:border-slate-800">
                          {children}
                        </h1>
                      ),
                      h2: ({ children }) => (
                        <h2 className="text-2xl font-semibold font-sans tracking-tight text-slate-800 dark:text-slate-100 mt-6 mb-3 pb-1 border-b border-slate-200 dark:border-slate-800/50">
                          {children}
                        </h2>
                      ),
                      h3: ({ children }) => (
                        <h3 className="text-xl font-medium font-sans text-slate-800 dark:text-slate-200 mt-5 mb-2">
                          {children}
                        </h3>
                      ),
                      p: ({ children }) => (
                        <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                          {children}
                        </p>
                      ),
                      strong: ({ children }) => (
                        <strong className="font-semibold text-slate-900 dark:text-white">
                          {children}
                        </strong>
                      ),
                      a: ({ href, children }) => (
                        <a
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-0.5"
                        >
                          {children}
                        </a>
                      ),
                      ul: ({ children }) => (
                        <ul className="list-disc list-inside space-y-1.5 mb-4 pl-4 text-slate-600 dark:text-slate-300">
                          {children}
                        </ul>
                      ),
                      ol: ({ children }) => (
                        <ol className="list-decimal list-inside space-y-1.5 mb-4 pl-4 text-slate-600 dark:text-slate-300">
                          {children}
                        </ol>
                      ),
                      li: ({ children }) => (
                        <li className="text-base">{children}</li>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-4 border-indigo-500 pl-4 py-1.5 my-4 italic bg-indigo-500/5 dark:bg-indigo-500/10 rounded-r-lg text-slate-600 dark:text-slate-300">
                          {children}
                        </blockquote>
                      ),
                      code: ({ className, children, ...props }) => {
                        const inline = !className;
                        return inline ? (
                          <code className="px-1.5 py-0.5 rounded-md font-mono text-sm bg-slate-200/60 dark:bg-slate-800 text-rose-600 dark:text-rose-400">
                            {children}
                          </code>
                        ) : (
                          <pre className="p-4 rounded-xl overflow-x-auto font-mono text-sm bg-slate-900 border border-slate-800 text-slate-100 my-4 shadow-inner">
                            <code {...props}>{children}</code>
                          </pre>
                        );
                      },
                      img: ({ src, alt }) => (
                        <img
                          src={src}
                          alt={alt}
                          referrerPolicy="no-referrer"
                          className="max-w-full h-auto rounded-lg mx-auto shadow-xs my-6 inline-block"
                        />
                      ),
                      table: ({ children }) => (
                        <div className="overflow-x-auto my-6 border border-slate-200 dark:border-slate-800 rounded-xl">
                          <table className="w-full text-left border-collapse">{children}</table>
                        </div>
                      ),
                      th: ({ children }) => (
                        <th className="px-4 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold border-b border-slate-200 dark:border-slate-800 text-sm">
                          {children}
                        </th>
                      ),
                      td: ({ children }) => (
                        <td className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300 text-sm">
                          {children}
                        </td>
                      ),
                    }}
                  >
                    {content}
                  </Markdown>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
