'use client';
import React, { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import {
  ChevronsRight,
  ArrowUpRight,
  Menu,
  X,
  Mail,
  Linkedin,
  Github,
  MoveUpRight,
  Send,
  FlaskConical,
  FileText,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import VidyatejLogo from '@/components/VidyatejLogo';

// --- Main Page Component ---
export default function HomePage() {
  const [scrolled, setScrolled] = useState(false);
  const scrollProgressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      
      const progressEl = scrollProgressRef.current;
      if (progressEl) {
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        progressEl.style.transform = `scaleX(${progress / 100})`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, index * 100);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );
    
    document.querySelectorAll('.card, .section-header, .special-card').forEach(el => {
        observer.observe(el);
    });

    return () => {
        window.removeEventListener('scroll', handleScroll);
        observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={scrollProgressRef} className="fixed top-0 left-0 h-1 bg-gradient-to-r from-primary via-accent-custom to-accent-cyan z-[100] transform-origin-left transition-transform duration-100 ease-linear"></div>
      <GradientOrbs />
      <DotBackground />

      <div className="relative z-10 flex flex-col min-h-screen">
        <Navigation scrolled={scrolled} />
        <main className="flex-grow">
          <HeroSection />
          <FeaturesSection />
          <HowItHelpsSection />
        </main>
        <Footer />
      </div>
    </>
  );
}

// --- Page Sections ---

const Navigation = ({ scrolled }: { scrolled: boolean }) => {
    const [isOpen, setIsOpen] = useState(false);
    return(
        <nav className={cn("fixed top-0 left-0 right-0 z-50 transition-all duration-300", scrolled ? "bg-background/95 backdrop-blur-2xl border-b border-primary/20 shadow-lg shadow-black/30" : "")}>
            <div className="max-w-7xl mx-auto px-4">
                <div className="flex items-center justify-between h-20">
                    <Link href="/" className="flex items-center gap-3 text-xl font-bold font-headline tracking-wide transition-transform hover:-translate-y-0.5">
                       <VidyatejLogo className="h-10 w-10 flex-shrink-0 animate-logo-glow" />
                       <span>Vidyatej</span>
                    </Link>
                    <button className="md:hidden p-2 transition-transform hover:scale-110" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>
             <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-background border-b border-border"
                    >
                        <div className="p-4">
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}

const HeroSection = () => (
    <section className="relative pt-32 pb-20 text-center overflow-hidden">
        <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,rgba(128,128,128,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(128,128,128,0.04)_1px,transparent_1px)] bg-[size:14px_24px] animate-grid-move"></div>
        <div className="absolute left-0 top-0 -z-10 h-2/3 w-full bg-[radial-gradient(circle_600px_at_50%_200px,hsl(var(--primary)/0.25),transparent)] animate-pulse"></div>

        <div className="container mx-auto px-4">
             <motion.span
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-block mb-6 px-4 py-2 text-sm font-medium rounded-full border border-primary/30 bg-primary/10 text-primary animate-badge-float backdrop-blur-md">
                🚀 The Future of Career Planning is Here
            </motion.span>
            
            <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-4xl md:text-6xl font-extrabold font-headline mb-6 tracking-tighter leading-tight"
            >
                Your AI Career Guide <br />
                <span className="gradient-text">Igniting Bright Futures</span>
            </motion.h1>
            
            <motion.p 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                className="max-w-2xl mx-auto text-lg text-muted-foreground mb-10"
            >
                From personalized roadmaps to AI-powered skill assessments and resume analysis, 
                Vidyatej is your all-in-one platform for landing your dream job in tech.
            </motion.p>
        </div>
    </section>
);

const FeaturesSection = () => (
    <section id="features" className="py-20">
        <div className="container mx-auto px-4">
            <div className="section-header text-center mb-12">
                <h2 className="section-title text-3xl md:text-4xl font-extrabold font-headline mb-4 relative inline-block">
                    Our Core Features
                    <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 h-0.5 w-0 group-[.visible]:w-3/5 bg-gradient-to-r from-primary to-accent-custom transition-all duration-700"></span>
                </h2>
                <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
                    Powerful tools designed to accelerate your career journey from student to professional.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <FeatureCard 
                icon={<Send />}
                title="Roadmap Generator"
                description="Generate a personalized career plan with skills, projects, and a timeline tailored to your goals."
                href="/roadmap"
                delay={0.1}
              />
              <FeatureCard 
                icon={<FlaskConical />}
                title="SkillFit Test"
                description="Take AI-generated tests to assess your skills, identify gaps, and get targeted feedback."
                href="/skill-fit-test"
                delay={0.2}
              />
              <FeatureCard 
                icon={<FileText />}
                title="Resume Analyzer"
                description="Get instant AI feedback on your resume to improve its ATS score and overall impact."
                href="/resume-analyzer"
                delay={0.3}
              />
            </div>
        </div>
    </section>
);


const HowItHelpsSection = () => (
  <section id="how-it-helps" className="py-20 bg-card border-y border-border relative">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,hsl(var(--primary)/0.05),transparent_50%),radial-gradient(circle_at_80%_50%,hsl(var(--accent-custom)/0.05),transparent_50%)] pointer-events-none"></div>
    <div className="container mx-auto px-4 relative">
      <div className="section-header text-center mb-12">
        <h2 className="section-title text-3xl md:text-4xl font-extrabold font-headline mb-4 relative inline-block">
          How VidyaTej Helps Students
           <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 h-0.5 w-0 group-[.visible]:w-3/5 bg-gradient-to-r from-primary to-accent-custom transition-all duration-700"></span>
        </h2>
        <p className="max-w-3xl mx-auto mt-4 text-muted-foreground">
          VidyaTej empowers students to take control of their learning journey and career growth through intelligent, personalized guidance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <HelpCard number="01" icon={<Send/>} title="Personalized Skill Roadmap" description="VidyaTej analyzes your stream, year of study, and career goal to create a custom learning roadmap just for you." delay={0.1}/>
        <HelpCard number="02" icon={<MoveUpRight/>} title="Identify and Fill Skill Gaps" description="Our AI engine compares your current skills with market expectations for your dream role and highlights what's missing." delay={0.2}/>
        <HelpCard number="03" icon={<FlaskConical/>} title="Project-Based Learning" description="VidyaTej helps you build real-world projects. Each roadmap includes project ideas to build a strong portfolio." delay={0.3}/>
        <HelpCard number="04" icon={<ArrowUpRight/>} title="Skill Verification" description="Take quizzes, submit projects, or upload proof of work to verify your skills and build credibility." delay={0.4}/>
        <HelpCard number="05" icon={<Github/>} title="Find My Job" description="Connect to real job and internship opportunities that match your verified skills and salary goals." delay={0.5}/>
        <HelpCard number="06" icon={<Linkedin/>} title="Continuous Guidance" description="Receive motivational nudges, weekly learning goals, and personalized feedback throughout your journey." delay={0.6}/>
      </div>
      
      <div className="card special-card mt-16 bg-gradient-to-br from-primary/15 to-accent-custom/15 border border-primary/30 p-8 text-center relative overflow-hidden">
        <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-r from-transparent via-primary/10 to-transparent animate-shimmer"></div>
        <p className="text-xl font-medium relative z-10">
          <strong>In short:</strong> VidyaTej is not just a platform — it's a mentor, career planner, and skill coach that walks with you from learning your first language to landing your first job.
        </p>
      </div>
    </div>
  </section>
);


const Footer = () => (
  <footer className="border-t border-border mt-20 relative">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        <div className="footer-section">
          <h4 className="font-headline text-lg font-semibold mb-4 relative inline-block">VidyaTej<span className="absolute -bottom-1.5 left-0 w-8 h-0.5 bg-primary"></span></h4>
          <p className="text-sm text-muted-foreground">Empowering students to achieve their career dreams through AI-powered guidance.</p>
        </div>
        <div className="footer-section">
          <h4 className="font-headline text-lg font-semibold mb-4 relative inline-block">Quick Links<span className="absolute -bottom-1.5 left-0 w-8 h-0.5 bg-primary"></span></h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#features" className="text-muted-foreground transition-all hover:text-primary hover:translate-x-1.5 inline-flex items-center gap-2">Features</a></li>
            <li><a href="#how-it-helps" className="text-muted-foreground transition-all hover:text-primary hover:translate-x-1.5 inline-flex items-center gap-2">How It Helps</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4 className="font-headline text-lg font-semibold mb-4 relative inline-block">Resources<span className="absolute -bottom-1.5 left-0 w-8 h-0.5 bg-primary"></span></h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/roadmap" className="text-muted-foreground transition-all hover:text-primary hover:translate-x-1.5 inline-flex items-center gap-2">Roadmap Generator</Link></li>
            <li><Link href="/skill-fit-test" className="text-muted-foreground transition-all hover:text-primary hover:translate-x-1.5 inline-flex items-center gap-2">SkillFit Test</Link></li>
            <li><Link href="/resume-analyzer" className="text-muted-foreground transition-all hover:text-primary hover:translate-x-1.5 inline-flex items-center gap-2">Resume Analyzer</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4 className="font-headline text-lg font-semibold mb-4 relative inline-block">Connect<span className="absolute -bottom-1.5 left-0 w-8 h-0.5 bg-primary"></span></h4>
          <ul className="space-y-2 text-sm">
            <li><a href="mailto:pravachan47@gmail.com" className="text-muted-foreground transition-all hover:text-primary hover:translate-x-1.5 inline-flex items-center gap-2"><Mail size={16} className="transition-transform group-hover:scale-125" /> pravachan47@gmail.com</a></li>
            <li><a href="https://www.linkedin.com/in/pravachan-d-s-0a615136a/" target="_blank" rel="noopener noreferrer" className="group text-muted-foreground transition-all hover:text-primary hover:translate-x-1.5 inline-flex items-center gap-2"><Linkedin size={16} className="transition-transform group-hover:scale-125" /> LinkedIn</a></li>
            <li><a href="https://github.com/Pravachan-D-S" target="_blank" rel="noopener noreferrer" className="group text-muted-foreground transition-all hover:text-primary hover:translate-x-1.5 inline-flex items-center gap-2"><Github size={16} className="transition-transform group-hover:scale-125" /> GitHub</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom border-t border-border mt-8 pt-6 text-center">
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} VidyaTej. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

// --- Subcomponents ---

const FeatureCard = ({ icon, title, description, href, delay }: { icon: React.ReactElement; title: string; description: string; href: string; delay: number }) => (
    <div className="card feature-card text-center p-8 flex flex-col items-center" style={{ transitionDelay: `${delay}s` }}>
        <div className="feature-icon mb-6 bg-primary/10 p-4 rounded-full w-20 h-20 flex items-center justify-center relative z-10 transition-all duration-400 ease-in-out group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent-custom group-hover:scale-110 group-hover:rotate-6">
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-primary to-accent-custom opacity-0 group-hover:opacity-60 blur-lg transition-opacity duration-400 z-[-1]"></div>
            {React.cloneElement(icon, { className: "w-8 h-8 text-primary transition-all duration-400 group-hover:text-primary-foreground group-hover:scale-110" })}
        </div>
        <h3 className="feature-title text-xl font-bold font-headline mb-3 transition-colors group-hover:text-primary">{title}</h3>
        <p className="text-muted-foreground flex-grow mb-6">{description}</p>
        <Link href={href} className="feature-link text-sm font-semibold text-primary inline-flex items-center gap-1 transition-all group-hover:gap-2 relative">
            Get Started
            <ChevronsRight size={16} className="transition-transform group-hover:translate-x-1" />
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
        </Link>
    </div>
);

const HelpCard = ({ number, icon, title, description, delay }: { number: string; icon: React.ReactElement; title: string; description: string; delay: number }) => (
    <div className="card help-card p-6 relative overflow-hidden" style={{ transitionDelay: `${delay}s` }}>
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-primary/10 border border-border rounded-lg transition-all group-hover:bg-primary/20 group-hover:scale-105">
          {React.cloneElement(icon, { className: "w-7 h-7 text-primary" })}
        </div>
        <span className="help-number absolute -top-2 -right-2 text-7xl font-extrabold text-foreground/5 opacity-50 transition-all duration-400 group-hover:opacity-80 group-hover:text-primary/10 group-hover:scale-110">{number}</span>
      </div>
      <h3 className="help-title text-lg font-bold font-headline mb-2 transition-colors group-hover:text-primary">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
);

// --- Background Effects ---

const GradientOrbs = () => (
    <div className="fixed top-0 left-0 w-full h-full z-0 pointer-events-none overflow-hidden">
        <div className="absolute w-[500px] h-[500px] bg-[radial-gradient(circle,hsl(var(--primary)/0.3),transparent)] -top-[250px] -left-[250px] rounded-full blur-3xl opacity-30 animate-float"></div>
        <div className="absolute w-[400px] h-[400px] bg-[radial-gradient(circle,hsl(var(--accent-custom)/0.3),transparent)] top-1/2 -right-[200px] rounded-full blur-3xl opacity-30 animate-float animation-delay-5000"></div>
        <div className="absolute w-[350px] h-[350px] bg-[radial-gradient(circle,hsl(var(--accent-cyan)/0.3),transparent)] bottom-[-175px] left-[30%] rounded-full blur-3xl opacity-30 animate-float animation-delay-10000"></div>
    </div>
);

const DotBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;
        
        const dots: any[] = [];
        const dotCount = 100;
        const maxDistance = 150;
        const mouseRadius = 150;
        let mouse = { x: null as number | null, y: null as number | null };

        class Dot {
            x: number; y: number; baseX: number; baseY: number; vx: number; vy: number; radius: number;
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.baseX = this.x;
                this.baseY = this.y;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.radius = 2;
            }

            draw() {
                if(!ctx) return;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'hsla(var(--primary), 0.5)';
                ctx.fill();
            }

            update() {
                const dx = (mouse.x ?? this.x) - this.x;
                const dy = (mouse.y ?? this.y) - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < mouseRadius && mouse.x !== null) {
                    const force = (mouseRadius - distance) / mouseRadius;
                    const angle = Math.atan2(dy, dx);
                    this.x -= Math.cos(angle) * force * 4;
                    this.y -= Math.sin(angle) * force * 4;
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

        function init() {
            dots.length = 0;
            for (let i = 0; i < dotCount; i++) {
                dots.push(new Dot());
            }
        }

        function connectDots() {
            if(!ctx) return;
            for (let i = 0; i < dots.length; i++) {
                for (let j = i + 1; j < dots.length; j++) {
                    const dx = dots[i].x - dots[j].x;
                    const dy = dots[i].y - dots[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < maxDistance) {
                        const opacity = (1 - distance / maxDistance) * 0.4;
                        ctx.beginPath();
                        ctx.strokeStyle = `hsla(var(--primary), ${opacity})`;
                        ctx.lineWidth = 1;
                        ctx.moveTo(dots[i].x, dots[i].y);
                        ctx.lineTo(dots[j].x, dots[j].y);
                        ctx.stroke();
                    }
                }
            }
        }

        let animationFrameId: number;
        function animate() {
            if (!ctx) return;
            ctx.clearRect(0, 0, width, height);

            dots.forEach(dot => dot.update());
            connectDots();

            animationFrameId = requestAnimationFrame(animate);
        }

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            init();
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouse.x = e.x;
            mouse.y = e.y;
        };

        const handleMouseLeave = () => {
            mouse.x = null;
            mouse.y = null;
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

    return <canvas ref={canvasRef} id="dotCanvas"></canvas>;
}
