import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { ArrowRight, Copy, Check, ExternalLink } from "lucide-react";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { PROFILE } from "../data/portfolio";

// Discord SVG Icon
const DiscordIcon = ({ size = 14, className, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    {...props}
  >
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.083.083 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 4.186.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.007-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.2.373.293a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.364 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-4.186.077.077 0 0 0 .032-.054c.442-4.665-.244-9.196-1.435-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

const API = '/api';
const TYPES = ["Motion Graphics", "Gaming", "Reaction", "IRL", "Vlogs", "Podcast", "Other"];
const BUDGETS = ["Below 100$", "Below 500$", "Below 1000$", "1000$ or more"];

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", project_type: "", budget: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const copyDiscord = () => {
    navigator.clipboard.writeText(PROFILE.discord);
    setCopied(true);
    toast.success("Discord handle copied");
    setTimeout(() => setCopied(false), 1800);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Please fill in name, email and message.");
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, { ...form });
      toast.success("Message sent — I'll get back to you soon.");
      setForm({ name: "", email: "", project_type: "", budget: "", message: "" });
    } catch (err) {
      const msg = err?.response?.data?.detail || err?.message || "Something went wrong. Try Discord instead.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative z-10 py-24 md:py-32 px-6 md:px-12 lg:px-24">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="font-heading text-[16vw] lg:text-[11vw] font-black uppercase tracking-tighter leading-none"
      >
        Let&apos;s talk<span className="text-[#2997FF]">.</span>
      </motion.h2>

      <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 mt-12">
        <div className="lg:col-span-4 flex flex-col gap-8">
          <p className="text-lg text-[#a1a1aa] leading-relaxed">
            Got a project, a channel to grow, or footage that needs magic? Drop the details and I&apos;ll reply within 24 hours.
          </p>
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#a1a1aa]">Email</span>
            <a href={`mailto:${PROFILE.email}`} data-testid="contact-email-link" className="block font-heading text-xl mt-1 hover:text-[#2997FF] transition-colors">
              {PROFILE.email}
            </a>
          </div>
          <div className="grid grid-cols-[auto_auto] items-center justify-start gap-x-4 gap-y-3">
            <a
              href={PROFILE.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Discord profile"
              data-testid="contact-discord-link"
              data-cursor
              className="group h-10 inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-2.5 hover:bg-white hover:text-black transition-colors duration-300"
            >
              <DiscordIcon className="group-hover:text-[#2997FF] transition-colors" />
              <span className="font-mono text-sm">cloud7zy</span>
              <ExternalLink size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button onClick={copyDiscord} data-testid="contact-discord-copy" data-cursor className="inline-flex items-center gap-2 font-mono text-sm text-[#a1a1aa] hover:text-[#2997FF] transition-colors">
              {copied ? <Check size={14} className="text-[#2997FF]" /> : <Copy size={14} />}
              <span>Copy handle</span>
            </button>
            
            <a
              href={PROFILE.ytjobs}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-ytjobs-btn"
              data-cursor
              className="group col-span-2 justify-self-start h-10 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-medium hover:bg-white hover:text-black transition-colors duration-300"
            >
              Hire me on YTJobs
              <ExternalLink size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <form onSubmit={submit} data-testid="contact-form" className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-mono text-xs uppercase tracking-[0.15em] text-[#a1a1aa]">Name</label>
            <Input id="name" data-testid="contact-name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" className="h-12 bg-[#111] border-white/15 rounded-xl focus-visible:ring-[#2997FF]" />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="font-mono text-xs uppercase tracking-[0.15em] text-[#a1a1aa]">Email</label>
            <Input id="email" type="email" data-testid="contact-email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@email.com" className="h-12 bg-[#111] border-white/15 rounded-xl focus-visible:ring-[#2997FF]" />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs uppercase tracking-[0.15em] text-[#a1a1aa]">Project type</label>
            <Select value={form.project_type} onValueChange={(v) => set("project_type", v)}>
              <SelectTrigger data-testid="contact-type" className="h-12 bg-[#111] border-white/15 rounded-xl">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent className="bg-[#111] border-white/15 text-white">
                {TYPES.map((t) => <SelectItem key={t} value={t} data-testid={`type-opt-${t}`}>{t}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-mono text-xs uppercase tracking-[0.15em] text-[#a1a1aa]">Budget</label>
            <Select value={form.budget} onValueChange={(v) => set("budget", v)}>
              <SelectTrigger data-testid="contact-budget" className="h-12 bg-[#111] border-white/15 rounded-xl">
                <SelectValue placeholder="Select budget" />
              </SelectTrigger>
              <SelectContent className="bg-[#111] border-white/15 text-white">
                {BUDGETS.map((b) => <SelectItem key={b} value={b} data-testid={`budget-opt-${b}`}>{b}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="md:col-span-2 flex flex-col gap-2">
            <label htmlFor="message" className="font-mono text-xs uppercase tracking-[0.15em] text-[#a1a1aa]">Message</label>
            <Textarea id="message" data-testid="contact-message" value={form.message} onChange={(e) => set("message", e.target.value)} placeholder="Tell me about the project..." rows={6} className="bg-[#111] border-white/15 rounded-xl resize-none focus-visible:ring-[#2997FF]" />
          </div>
          <button
            type="submit"
            disabled={loading}
            data-testid="contact-submit"
            data-cursor
            className="md:col-span-2 group inline-flex items-center justify-center gap-3 rounded-full bg-white text-black px-8 py-4 font-medium hover:bg-[#2997FF] hover:text-white transition-colors duration-300 disabled:opacity-60"
          >
            {loading ? "Sending…" : "Send message"}
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </form>
      </div>
    </section>
  );
};