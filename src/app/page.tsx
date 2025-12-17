'use client';
import React, { useEffect, useRef, useState } from 'react';
import {
  FileText,
  FlaskConical,
  Briefcase,
  Sparkles,
  Map,
  SearchCheck,
  BadgeCheck,
  ChevronRight,
  ArrowRight,
  Menu,
  X,
  Github,
  Linkedin,
  Mail
} from 'lucide-react';

// --- Types ---
interface DotType {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  update: () => void;
  draw: () => void;
}

// --- Components ---

const DotCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const dots: DotType[] = [];
    const dotCount = 100;
    const maxDistance = 150;
    const mouseRadius = 150;
    let mouse = { x: -1000, y: -1000 };

    class Dot implements DotType {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      vx: number;
      vy: number;
      radius: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.baseX = this.x;
        this.baseY = this.y;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 2 + 1;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        // Using getComputedStyle to read CSS variable could be robust, but hardcoding for performance in animation loop is acceptable.
        // We will stick to the previous color logic but maybe adjust opacity slightly.
        ctx.fillStyle = 'rgba(99, 102, 241, 0.6)'; 
        ctx.fill();
      }

      update() {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouseRadius) {
          const force = (mouseRadius - distance) / mouseRadius;
          const angle = Math.atan2(dy, dx);
          this.x -= Math.cos(angle) * force * 5;
          this.y -= Math.sin(angle) * force * 5;
        } else {
          this.x += (this.baseX - this.x) * 0.05;
          this.y += (this.baseY - this.y) * 0.05;
        }

        this.baseX += this.vx;
        this.baseY += this.vy;

        if (this.baseX < 0 || this.baseX > width) this.vx *= -1;
        if (this.baseY < 0 || this.baseY > height) this.vy *= -1;

        this.draw();
      }
    }

    const init = () => {
      dots.length = 0;
      for (let i = 0; i < dotCount; i++) {
        dots.push(new Dot());
      }
    };

    const connectDots = () => {
      if(!ctx) return;
      for (let i = 0; i < dots.length; i++) {
        for (let j = i + 1; j < dots.length; j++) {
          const dx = dots[i].x - dots[j].x;
          const dy = dots[i].y - dots[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            const opacity = (1 - distance / maxDistance) * 0.4;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(99, 102, 241, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.moveTo(dots[i].x, dots[i].y);
            ctx.lineTo(dots[j].x, dots[j].y);
            ctx.stroke();
          }
        }
      }
    };

    let animationFrameId: number;
    const animate = () => {
      if(!ctx) return;
      ctx.clearRect(0, 0, width, height);
      dots.forEach((dot) => dot.update());
      connectDots();
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    init();
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas id="dotCanvas" ref={canvasRef} />;
};

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'How It Helps', href: '#how-it-helps' },
    { name: 'Roadmap', href: '#roadmap' },
  ];

  return (
    <nav className={scrolled ? 'scrolled' : ''}>
      <div className="container">
        <a href="#" className="logo flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-indigo-500" />
          VidyaTej
        </a>
        
        <ul className="nav-links hidden md:flex">
          {navLinks.map((link) => (
            <li key={link.name}>
              <a href={link.href}>{link.name}</a>
            </li>
          ))}
          <li>
            <a href="#started" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.9rem' }}>
              Get Started
            </a>
          </li>
        </ul>

        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-white p-2"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-[#0a0a0f] border-b border-[#27272a]">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="w-full mt-4 btn btn-primary">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

const AppFooter = () => (
  <footer>
    <div className="footer-grid">
      <div className="footer-section">
        <h4>VidyaTej</h4>
        <p>Empowering students to achieve their career dreams through AI-powered guidance.</p>
      </div>
      <div className="footer-section">
        <h4>Quick Links</h4>
        <a href="#features">Features</a>
        <a href="#how-it-helps">How It Helps</a>
        <a href="#about">About Us</a>
      </div>
      <div className="footer-section">
        <h4>Resources</h4>
        <a href="#roadmap">Roadmap Generator</a>
        <a href="#skill-test">SkillFit Test</a>
        <a href="#resume-analyzer">Resume Analyzer</a>
      </div>
      <div className="footer-section">
        <h4>Connect</h4>
        <a href="mailto:pravachan47@gmail.com" className="flex items-center gap-2">
          <Mail size={16} /> pravachan47@gmail.com
        </a>
        <a href="https://www.linkedin.com/in/pravachan-d-s-0a615136a/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
          <Linkedin size={16} /> LinkedIn
        </a>
        <a href="https://github.com/Pravachan-D-S" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
          <Github size={16} /> GitHub
        </a>
      </div>
    </div>
    <div className="footer-bottom">
      <p>&copy; {new Date().getFullYear()} VidyaTej. All rights reserved.</p>
    </div>
  </footer>
);

export default function App() {
  useEffect(() => {
    // Smooth scroll for anchor links
    const anchors = document.querySelectorAll('a[href^="#"]');
    const handler = (e: Event) => {
      e.preventDefault();
      const targetId = (e.currentTarget as HTMLAnchorElement).getAttribute('href');
      if (!targetId || targetId === '#') return;
      
      const target = document.querySelector(targetId);
      if (target) {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - 80, // 80px offset for nav
          behavior: 'smooth'
        });
      }
    };
    anchors.forEach(anchor => anchor.addEventListener('click', handler));

    return () => {
      anchors.forEach(anchor => anchor.removeEventListener('click', handler));
    };
  }, []);

  return (
    <div className="app-container">
      <DotCanvas />
      <Navigation />
      
      {/* Hero Section */}
      <section className="hero">
        <div className="fade-in">
            <span style={{ display: 'inline-block', marginBottom: '1.5rem', padding: '0.4rem 1rem', borderRadius: '9999px', border: '1px solid rgba(99, 102, 241, 0.3)', background: 'rgba(99, 102, 241, 0.1)', color: '#818cf8', fontSize: '0.875rem', fontWeight: 500 }}>
             🚀 The Future of Career Planning is Here
            </span>
        </div>
        
        <h1 className="fade-in">
          Your AI Career Guide <br />
          Igniting Bright Futures
        </h1>
        
        <p className="fade-in">
          From personalized roadmaps to AI-powered skill assessments and resume analysis, 
          Vidyatej is your all-in-one platform for landing your dream job in tech.
        </p>
        
        <div className="fade-in" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="#" className="btn btn-primary">
            Start Your Journey <ArrowRight size={20} style={{ marginLeft: '8px' }} />
          </a>
          <a href="#" className="btn btn-secondary">
            View Demo
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section id="features">
        <div className="container">
          <h2>Our Features</h2>
          <p className="section-subtitle">
            Powerful tools designed to accelerate your career journey from student to professional.
          </p>

          <div className="grid grid-3">
            <FeatureCard 
              icon={<Map />}
              title="Roadmap Generator"
              description="Generate a personalized career plan with skills, projects, and a timeline tailored to your goals."
            />
            <FeatureCard 
              icon={<FlaskConical />}
              title="SkillFit Test"
              description="Take AI-generated tests to assess your skills, identify gaps, and get targeted feedback."
            />
            <FeatureCard 
              icon={<FileText />}
              title="Resume Analyzer"
              description="Get instant AI feedback on your resume to improve its ATS score and overall impact."
            />
          </div>
        </div>
      </section>

      {/* How It Helps Section */}
      <section id="how-it-helps">
        <div className="container">
          <h2>How VidyaTej Helps Students</h2>
          <p className="section-subtitle">
            VidyaTej empowers students to take control of their learning journey and career 
            growth through intelligent, personalized guidance.
          </p>

          <div className="grid grid-2">
            <HelpCard 
              number="01"
              icon={<Map />}
              title="Personalized Skill Roadmap"
              description="VidyaTej analyzes your stream, year of study, and career goal to create a custom learning roadmap just for you."
            />
            <HelpCard 
              number="02"
              icon={<SearchCheck />}
              title="Identify and Fill Skill Gaps"
              description="Our AI engine compares your current skills with market expectations for your dream role and highlights what's missing."
            />
            <HelpCard 
              number="03"
              icon={<FlaskConical />}
              title="Project-Based Learning"
              description="VidyaTej helps you build real-world projects. Each roadmap includes project ideas to build a strong portfolio."
            />
            <HelpCard 
              number="04"
              icon={<BadgeCheck />}
              title="Skill Verification"
              description="Take quizzes, submit projects, or upload proof of work to verify your skills and build credibility."
            />
            <HelpCard 
              number="05"
              icon={<Briefcase />}
              title="Find My Job"
              description="Connect to real job and internship opportunities that match your verified skills and salary goals."
            />
            <HelpCard 
              number="06"
              icon={<Sparkles />}
              title="Continuous Guidance"
              description="Receive motivational nudges, weekly learning goals, and personalized feedback throughout your journey."
            />
          </div>

          <div className="highlight">
            <p>
              <strong>In short:</strong> VidyaTej is not just a platform — it's a mentor, career planner, and skill 
              coach that walks with you from learning your first language to landing your first job.
            </p>
          </div>
        </div>
      </section>

      <AppFooter />
    </div>
  );
}

// --- Subcomponents ---

const FeatureCard = ({ icon, title, description }: any) => (
  <div className="card feature-card">
    <div className="icon-container">
      {React.cloneElement(icon, { size: 40 })}
    </div>
    <h3>{title}</h3>
    <p>{description}</p>
    <a href="#" style={{ color: 'var(--primary-light)', textDecoration: 'none', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: 'auto' }}>
      Get Started <ChevronRight size={16} />
    </a>
  </div>
);

const HelpCard = ({ number, icon, title, description }: any) => (
  <div className="card help-card">
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
      <div className="icon-container">
        {React.cloneElement(icon, { size: 30 })}
      </div>
      <span style={{ fontSize: '2.5rem', fontWeight: 800, color: 'rgba(255,255,255,0.05)', lineHeight: 1 }}>{number}</span>
    </div>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);
