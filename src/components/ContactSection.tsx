import { useState } from 'react';
import { Mail, Twitter, Globe, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GitHubUser } from '../types';

interface ContactSectionProps {
  user: GitHubUser | null;
}

export default function ContactSection({ user }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  if (!user) return null;

  // Derive direct social URLs
  const emailUrl = user.email ? `mailto:${user.email}` : `mailto:${user.login}@example.com`;
  const twitterUrl = user.twitter_username ? `https://twitter.com/${user.twitter_username}` : null;
  const websiteUrl = user.blog ? (user.blog.startsWith('http') ? user.blog : `https://${user.blog}`) : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setStatus('idle');

    // Simulate sending message to portfolio backend
    setTimeout(() => {
      setLoading(false);
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Auto clear success state
      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
      {/* Contact info column */}
      <div className="lg:col-span-2 space-y-6 flex flex-col justify-between">
        <div>
          <h2 className="text-2xl font-bold dark:text-slate-100 text-slate-800 tracking-tight font-sans mb-3">
            Get In Touch
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
            Have an exciting opportunity, project collaboration, or just want to discuss technical ideas? Reach out via any of the direct links below or drop a secure message using the form!
          </p>

          <div className="space-y-4">
            {/* Email link */}
            <a
              href={emailUrl}
              className="group flex items-center gap-4 p-3.5 rounded-xl border transition-all duration-300
                dark:bg-slate-900/40 dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-800/20
                bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50"
            >
              <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                <Mail className="h-5 w-5" />
              </div>
              <div className="overflow-hidden">
                <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">Mail Address</span>
                <span className="block text-sm dark:text-slate-100 text-slate-800 font-medium truncate">
                  {user.email || `${user.login}@github.com`}
                </span>
              </div>
            </a>

            {/* Twitter link */}
            {twitterUrl && (
              <a
                href={twitterUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 p-3.5 rounded-xl border transition-all duration-300
                  dark:bg-slate-900/40 dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-800/20
                  bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50"
              >
                <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                  <Twitter className="h-5 w-5" />
                </div>
                <div>
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">Twitter</span>
                  <span className="block text-sm dark:text-slate-100 text-slate-800 font-medium whitespace-nowrap">
                    @{user.twitter_username}
                  </span>
                </div>
              </a>
            )}

            {/* Website link */}
            {websiteUrl && (
              <a
                href={websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-4 p-3.5 rounded-xl border transition-all duration-300
                  dark:bg-slate-900/40 dark:border-slate-800 dark:hover:border-slate-700 dark:hover:bg-slate-800/20
                  bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/50"
              >
                <div className="p-2.5 rounded-lg bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 group-hover:scale-110 transition-transform">
                  <Globe className="h-5 w-5" />
                </div>
                <div className="overflow-hidden">
                  <span className="block text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold">Personal Web</span>
                  <span className="block text-sm dark:text-slate-100 text-slate-800 font-medium truncate">
                    {user.blog}
                  </span>
                </div>
              </a>
            )}
          </div>
        </div>

        {/* Dynamic Location indicator */}
        {user.location && (
          <div className="p-4 rounded-xl border border-dashed dark:border-slate-800 border-slate-200 text-xs text-slate-400 dark:text-slate-500 font-mono">
            🕒 Active timezone location: <strong className="dark:text-slate-300 text-slate-700">{user.location}</strong>
          </div>
        )}
      </div>

      {/* Message submit form column */}
      <div className="lg:col-span-3 rounded-2xl border p-6 md:p-8 dark:bg-slate-900/40 dark:border-slate-800 bg-white border-slate-200 shadow-xs">
        <h3 className="text-lg font-bold dark:text-slate-100 text-slate-800 tracking-tight font-sans mb-5">
          Send Message
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name-input" className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5 font-sans">
                Full Name *
              </label>
              <input
                id="name-input"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2.5 text-sm rounded-xl border dark:border-slate-800 border-slate-200 bg-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-hidden dark:text-slate-100 text-slate-800"
                placeholder="Name"
              />
            </div>

            <div>
              <label htmlFor="email-input" className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5 font-sans">
                Email Address *
              </label>
              <input
                id="email-input"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2.5 text-sm rounded-xl border dark:border-slate-800 border-slate-200 bg-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-hidden dark:text-slate-100 text-slate-800"
                placeholder="Email"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject-input" className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5 font-sans">
              Subject
            </label>
            <input
              id="subject-input"
              type="text"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              className="w-full px-4 py-2.5 text-sm rounded-xl border dark:border-slate-800 border-slate-200 bg-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-hidden dark:text-slate-100 text-slate-800"
              placeholder="Project Topic / Inquiry"
            />
          </div>

          <div>
            <label htmlFor="message-input" className="block text-xs font-semibold dark:text-slate-300 text-slate-700 mb-1.5 font-sans">
              Message Contents *
            </label>
            <textarea
              id="message-input"
              required
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-2.5 text-sm rounded-xl border dark:border-slate-800 border-slate-200 bg-transparent focus:ring-2 focus:ring-indigo-500 focus:outline-hidden dark:text-slate-100 text-slate-800 resize-none"
              placeholder="Hi there! I would love to talk to you about..."
            />
          </div>

          {/* Form Feedback Alerts */}
          <AnimatePresence mode="wait">
            {status === 'success' && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex items-center gap-2 p-3.5 rounded-xl border border-emerald-200 bg-emerald-50 dark:border-emerald-800/30 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 text-sm font-medium"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>Thank you! Your simulated message has been captured successfully.</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex justify-end">
            <button
              id="send-message-btn"
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 transition-all cursor-pointer shadow-md inline-flex items-center gap-2 disabled:opacity-75 focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
