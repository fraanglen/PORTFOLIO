import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Github, Linkedin, Mail, Download, ArrowRight, ExternalLink, Code2,
  Database, Wrench, Sparkles, Briefcase, GraduationCap, Send, MapPin, Phone, Heart,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import { Particles } from "@/components/Particles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import profilePhoto from "@/assets/fraanglen.png";

export const Route = createFileRoute("/")({
  component: Index,
});

const skills = [
  { icon: Code2, title: "Programming", items: ["Java", "Python", "HTML", "CSS", "JavaScript"] },
  { icon: Database, title: "Database", items: ["SQL"] },
  { icon: Wrench, title: "Tools & Platforms", items: ["Git", "GitHub", "VSCode", "Canva", "MS-Excel"] },
  { icon: Heart, title: "Soft Skills", items: ["Communication", "Problem-Solving", "Teamwork", "Time Management"] },
  { icon: Sparkles, title: "Languages", items: ["Tamil", "English"] },
];

const projects = [
  {
    title: "RuleBot — AI Chat Assistant",
    description: "An intelligent rule-based chat assistant built with Spring Boot, integrating AI for contextual conversations.",
    tech: ["Java", "Spring Boot", "AI"],
    link: "https://github.com/Fraanglen",
  },
  {
    title: "Course Registration System",
    description: "Backend-driven course registration platform handling enrollments, schedules, and student records.",
    tech: ["Spring Boot", "REST API", "SQL"],
    link: "https://github.com/Fraanglen",
  },
  {
    title: "Blood Bank Management System",
    description: "Web app to manage donors, blood inventory, and requests with secure data handling.",
    tech: ["PHP", "SQL", "HTML/CSS"],
    link: "https://github.com/Fraanglen",
  },
  {
    title: "AI-Based Sports Talent Assessment",
    description: "ML pipeline that analyzes athlete performance metrics to predict talent and growth potential.",
    tech: ["Python", "ML", "Data Science"],
    link: "https://github.com/Fraanglen",
  },
  {
    title: "IoT Accident Detection & Alert System",
    description: "An IoT-based system that automatically detects vehicle crashes using sensors and instantly sends emergency alerts with location details to reduce response time and save lives.",
    tech: ["IoT", "Sensors", "GPS", "Embedded"],
    link: "https://github.com/Fraanglen",
  },
  {
    title: "Café Management System",
    description: "A Café Management System that allows customers to browse the menu, place orders, and manage their cart online. It also provides an admin panel to manage menu items, track orders, and handle staff operations efficiently.",
    tech: ["Java", "Spring Boot", "SQL", "Web"],
    link: "https://github.com/Fraanglen",
  },
];

const experience = [
  {
    role: "Advanced Java Intern",
    company: "Emglitz Technologies",
    period: "Internship",
    points: ["Built backend modules using Advanced Java & Servlets", "Integrated SQL databases for production workflows"],
  },
  {
    role: "AI & ML Intern",
    company: "Techforge",
    period: "Internship",
    points: ["Developed machine learning models for real-world datasets", "Collaborated on AI-driven product features"],
  },
];

function Index() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Particles fullscreen />
      <Navbar />
      <Toaster richColors position="top-right" />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Contact />
      <Footer />
    </div>
  );
}

function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  return (
    <section id="home" className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
      <div aria-hidden className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
      <div aria-hidden className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-secondary/20 blur-3xl" />
      <div className="relative max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-6 h-44 w-44 md:h-52 md:w-52 rounded-full overflow-hidden border-2 border-primary/60 shadow-soft ring-4 ring-primary/20"
        >
          <img
            src={profilePhoto}
            alt="Fraanglen M portrait"
            className="h-full w-full object-cover rounded-full bg-transparent scale-125"
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-card/60 backdrop-blur px-4 py-1.5 text-xs font-medium text-muted-foreground mb-6"
        >
          <span className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
          Available for opportunities
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          Hi, I'm <span className="text-gradient">Fraanglen M</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 text-lg md:text-2xl font-medium text-foreground/80"
        >
          Aspiring Developer <span className="text-primary">|</span> AI Enthusiast
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-5 max-w-2xl mx-auto text-base md:text-lg text-muted-foreground"
        >
          I craft scalable backend systems with Java & Spring Boot and explore the
          intersection of intelligent applications and clean APIs.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Button
            size="lg"
            onClick={() => scrollTo("projects")}
            className="bg-gradient-primary text-primary-foreground shadow-soft hover:opacity-95 hover:-translate-y-0.5 transition-all"
          >
            View Projects <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button
            size="lg"
            onClick={() => scrollTo("contact")}
            className="bg-secondary text-secondary-foreground shadow-soft hover:opacity-95 hover:-translate-y-0.5 transition-all"
          >
            Hire Me <Send className="ml-2 h-4 w-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="border-border hover:bg-muted hover:-translate-y-0.5 transition-all"
          >
            <a href="/resume.pdf" download>
              <Download className="mr-2 h-4 w-4" /> Download Resume
            </a>
          </Button>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-8 flex items-center justify-center gap-3"
        >
          <a
            href="https://github.com/Fraanglen"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-card/70 backdrop-blur border border-border/60 hover:bg-gradient-primary hover:text-primary-foreground hover:-translate-y-0.5 transition-all"
          >
            <Github className="h-5 w-5" />
          </a>
          <a
            href="https://linkedin.com/in/fraanglen"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-card/70 backdrop-blur border border-border/60 hover:bg-gradient-primary hover:text-primary-foreground hover:-translate-y-0.5 transition-all"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          <a
            href="https://leetcode.com/u/Fraanglen"
            target="_blank"
            rel="noreferrer"
            aria-label="LeetCode"
            className="inline-flex h-11 px-4 items-center justify-center rounded-full bg-card/70 backdrop-blur border border-border/60 hover:bg-gradient-primary hover:text-primary-foreground hover:-translate-y-0.5 transition-all text-sm font-semibold"
          >
            LeetCode
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function SectionHeader({ kicker, title, subtitle }: { kicker: string; title: string; subtitle?: string }) {
  return (
    <Reveal className="text-center max-w-2xl mx-auto mb-14">
      <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-2">{kicker}</p>
      <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
    </Reveal>
  );
}

function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader kicker="About me" title="Where logic meets intelligence" />
        <Reveal>
          <div className="rounded-2xl bg-gradient-soft border border-border/60 p-8 md:p-12 shadow-card hover:-translate-y-0.5 transition-all">
            <p className="text-lg leading-relaxed text-foreground/85">
              I'm a developer who enjoys working where logic meets intelligence—building
              backend systems and exploring AI-driven solutions. With a strong base in{" "}
              <span className="font-semibold text-primary">Java and SQL</span>, I focus
              on creating applications that are efficient, reliable, and actually make
              sense. I like breaking down complex problems and turning them into clean,
              working solutions. Curiosity keeps me experimenting, whether it's
              optimizing code or making systems a bit smarter with AI. I believe good
              code should not only work—but work smart.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="py-24 px-6 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <SectionHeader kicker="Skills" title="What I work with" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="group h-full rounded-2xl bg-card/70 backdrop-blur-md border border-border/60 p-6 shadow-card hover:shadow-soft hover:-translate-y-1 transition-all duration-300">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground mb-4 group-hover:scale-110 transition-transform">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-lg mb-3">{s.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((it) => (
                    <span
                      key={it}
                      className="text-xs font-medium px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-foreground/85 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:bg-primary/20 hover:border-primary/60 hover:shadow-soft cursor-default"
                    >
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader kicker="Projects" title="Selected work" subtitle="A mix of backend systems and AI explorations." />
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <article className="group relative h-full rounded-2xl bg-card/70 backdrop-blur-md border border-border/60 p-7 shadow-card hover:shadow-soft hover:-translate-y-1 transition-all duration-300 overflow-hidden">
                <div aria-hidden className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-primary opacity-0 group-hover:opacity-20 blur-2xl transition-opacity" />
                <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                <p className="text-muted-foreground mb-5">{p.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {p.tech.map((t) => (
                    <span key={t} className="text-xs font-medium px-2.5 py-1 rounded-full bg-muted text-foreground/75 border border-border/60">
                      {t}
                    </span>
                  ))}
                </div>
                <Button asChild variant="outline" size="sm" className="hover:bg-gradient-primary hover:text-primary-foreground hover:border-transparent transition-all">
                  <a href={p.link} target="_blank" rel="noreferrer">
                    <Github className="mr-2 h-4 w-4" /> View on GitHub <ExternalLink className="ml-2 h-3 w-3" />
                  </a>
                </Button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-transparent">
      <div className="max-w-4xl mx-auto">
        <SectionHeader kicker="Experience" title="Internships & roles" />
        <div className="relative">
          <div aria-hidden className="absolute left-4 md:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-primary/40 via-secondary/40 to-transparent" />
          <div className="space-y-8">
            {experience.map((e, i) => (
              <Reveal key={e.company} delay={i * 0.1}>
                <div className={`relative md:flex ${i % 2 ? "md:flex-row-reverse" : ""}`}>
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 mt-5 h-3 w-3 rounded-full bg-gradient-primary ring-4 ring-background" />
                  <div className="md:w-1/2 pl-12 md:pl-0 md:px-8">
                    <div className="rounded-2xl bg-card/70 backdrop-blur-md border border-border/60 p-6 shadow-card hover:shadow-soft transition-all">
                      <div className="flex items-center gap-2 text-primary text-xs font-semibold uppercase tracking-wider mb-2">
                        <Briefcase className="h-3.5 w-3.5" /> {e.period}
                      </div>
                      <h3 className="font-semibold text-lg">{e.role}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{e.company}</p>
                      <ul className="space-y-1.5">
                        {e.points.map((pt) => (
                          <li key={pt} className="text-sm text-foreground/80 flex gap-2">
                            <span className="mt-2 h-1 w-1 rounded-full bg-primary shrink-0" />
                            {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <SectionHeader kicker="Education" title="Academic background" />
        <div className="space-y-5">
        <Reveal>
          <div className="rounded-2xl bg-gradient-soft border border-border/60 p-8 shadow-card flex items-start gap-5">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold">B.Tech, Information Technology</h3>
              <p className="text-muted-foreground">Nandha Engineering College · 2023 – 2027</p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-card/70 backdrop-blur border border-border/60 px-3 py-1 text-sm">
                <span className="font-semibold text-primary">CGPA</span>
                <span>8.5 / 10</span>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-2xl bg-card/70 backdrop-blur-md border border-border/60 p-8 shadow-card flex items-start gap-5">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold">Higher Secondary (12<sup>th</sup>)</h3>
              <p className="text-muted-foreground">Govt Higher School, Manjoor</p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-card/70 backdrop-blur border border-border/60 px-3 py-1 text-sm">
                <span className="font-semibold text-primary">Score</span>
                <span>85%</span>
              </div>
            </div>
          </div>
        </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in all fields");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      toast.error("Please enter a valid email");
      return;
    }
    setSending(true);
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:fraanglen1225@gmail.com?subject=${subject}&body=${body}`;
    setTimeout(() => {
      setSending(false);
      toast.success("Opening your email client…");
    }, 600);
  };

  return (
    <section id="contact" className="py-24 px-6 bg-transparent">
      <div className="max-w-5xl mx-auto">
        <SectionHeader kicker="Contact" title="Let's build something" subtitle="Open to internships, full-time roles, and interesting collaborations." />
        <div className="grid lg:grid-cols-5 gap-6">
          <Reveal className="lg:col-span-2">
            <div className="h-full rounded-2xl bg-gradient-soft border border-border/60 p-7 shadow-card space-y-5">
              <a href="mailto:fraanglen1225@gmail.com" className="flex items-start gap-3 group">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-card/70 backdrop-blur border border-border/60 group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all">
                  <Mail className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Email</p>
                  <p className="font-medium">fraanglen1225@gmail.com</p>
                </div>
              </a>
              <a href="tel:+917598508809" className="flex items-start gap-3 group">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-card/70 backdrop-blur border border-border/60 group-hover:bg-gradient-primary group-hover:text-primary-foreground transition-all">
                  <Phone className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Phone</p>
                  <p className="font-medium">+91 75985 08809</p>
                </div>
              </a>
              <div className="flex items-start gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-card/70 backdrop-blur border border-border/60">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">Location</p>
                  <p className="font-medium">Ooty, Nilgiris</p>
                </div>
              </div>
              <div className="pt-3 border-t border-border/60">
                <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Find me on</p>
                <div className="flex gap-2">
                  {[
                    { icon: Github, href: "https://github.com/Fraanglen", label: "GitHub" },
                    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                  ].map(({ icon: Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-card/70 backdrop-blur border border-border/60 hover:bg-gradient-primary hover:text-primary-foreground hover:-translate-y-0.5 transition-all"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                  <a
                    href="https://leetcode.com"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LeetCode"
                    className="inline-flex h-10 px-3 items-center justify-center rounded-lg bg-card/70 backdrop-blur border border-border/60 hover:bg-gradient-primary hover:text-primary-foreground hover:-translate-y-0.5 transition-all text-xs font-semibold"
                  >
                    LeetCode
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.1}>
            <form onSubmit={submit} className="rounded-2xl bg-card/70 backdrop-blur-md border border-border/60 p-7 shadow-card space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Name</label>
                  <Input
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    maxLength={100}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Email</label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    maxLength={255}
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium mb-1.5 block">Message</label>
                <Textarea
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me about your project or opportunity…"
                  maxLength={1000}
                />
              </div>
              <Button
                type="submit"
                disabled={sending}
                className="bg-gradient-primary text-primary-foreground shadow-soft hover:opacity-95 hover:-translate-y-0.5 transition-all"
              >
                <Send className="mr-2 h-4 w-4" />
                {sending ? "Sending…" : "Send message"}
              </Button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border/60 py-8 px-6 text-center text-sm text-muted-foreground">
      © {new Date().getFullYear()} Fraanglen M. Crafted with care.
    </footer>
  );
}
