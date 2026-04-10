
'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import './home.css';

export default function HomePage() {
  const dotCanvasRef = useRef<HTMLCanvasElement>(null);
  const navbarRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef<HTMLDivElement>(null);
  const [currentYear, setCurrentYear] = useState<string>('2025');

  useEffect(() => {
    // Only access browser APIs after mount
    setCurrentYear(new Date().getFullYear().toString());

    // Scroll Progress Bar
    const scrollProgress = scrollProgressRef.current;
    
    const updateScrollProgress = () => {
      if (!scrollProgress) return;
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrollPercent = (scrollTop / scrollHeight) * 100;
      scrollProgress.style.transform = `scaleX(${scrollPercent / 100})`;
    };

    window.addEventListener('scroll', updateScrollProgress);

    // Interactive Dot Background
    const canvas = dotCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    interface DotType {
        x: number;
        y: number;
        baseX: number;
        baseY: number;
        vx: number;
        vy: number;
        radius: number;
        draw: () => void;
        update: () => void;
    }

    const dots: DotType[] = [];
    const dotCount = 80; // Reduced for performance
    const maxDistance = 150;
    const mouseRadius = 150;
    let mouse = { x: null as number | null, y: null as number | null };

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
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = 2;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(99, 102, 241, 0.5)';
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

    const init = () => {
      dots.length = 0;
      for (let i = 0; i < dotCount; i++) {
        dots.push(new Dot());
      }
    };

    const connectDots = () => {
        if (!ctx) return;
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
      if (!ctx) return;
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
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
        mouse.x = null;
        mouse.y = null;
    };

    init();
    animate();
    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    // Navbar scroll effect
    const navbar = navbarRef.current;
    const handleScroll = () => {
      if (!navbar) return;
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);

    // Intersection Observer for fade-in effects
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
      });
    }, observerOptions);
    
    document.querySelectorAll('.card, .section-header, .special-card').forEach((el) => {
      observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', updateScrollProgress);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="home-root relative">
      <div className="scroll-progress" ref={scrollProgressRef}></div>
      <div className="gradient-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>
      <canvas id="dotCanvas" ref={dotCanvasRef} className="pointer-events-none fixed inset-0 z-0"></canvas>

      <div className="content-wrapper relative z-10">
        <nav id="navbar" ref={navbarRef} className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
          <div className="nav-container max-w-7xl mx-auto px-4">
            <div className="nav-content flex items-center justify-between h-20">
              <Link href="/" className="logo flex items-center gap-3 font-headline font-bold text-xl">
                  <svg className="logo-svg w-10 h-10" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                          <radialGradient id="outer-glow" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                              <stop offset="70%" stopColor="#6366f1" stopOpacity="0" />
                              <stop offset="85%" stopColor="#6366f1" stopOpacity="0.3" />
                              <stop offset="95%" stopColor="#43D5FF" stopOpacity="0.8" />
                              <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                          </radialGradient>
                          <linearGradient id="flame-gradient" x1="0.5" y1="0" x2="0.5" y2="1">
                              <stop stopColor="#43D5FF" />
                              <stop offset="1" stopColor="#6366f1" />
                          </linearGradient>
                      </defs>
                      <circle cx="20" cy="20" r="19.5" fill="url(#outer-glow)" />
                      <circle cx="20" cy="20" r="18" stroke="#6366f1" strokeWidth="1.5" />
                      <path d="M7 29C11 25 14 24 20 24C26 24 29 25 33 29L20 32L7 29Z" fill="#B0BEC5" />
                      <path d="M10 18L20 15L30 18L20 21L10 18Z" fill="#B0B5C0" stroke="#78909C" strokeWidth="0.5" />
                      <path d="M20 9C21.5 10.5 21.5 12.5 20 14C18.5 12.5 18.5 10.5 20 9Z" fill="url(#flame-gradient)" />
                  </svg>
                  <span>Vidyatej</span>
              </Link>
            </div>
          </div>
        </nav>

        <main>
          <section className="hero relative pt-32 pb-20 text-center overflow-hidden">
            <div className="hero-bg-grid absolute inset-0 -z-10"></div>
            <div className="hero-bg-radial absolute inset-0 -z-10 opacity-50"></div>
            <div className="container mx-auto px-4">
              <span className="hero-badge inline-block mb-6 px-4 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium">🚀 The Future of Career Planning is Here</span>
              <h1 className="hero-title text-4xl md:text-6xl font-headline font-extrabold mb-6 leading-tight">
                Your AI Career Guide <br />
                <span className="gradient-text">Igniting Bright Futures</span>
              </h1>
              <p className="hero-description text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
                From personalized roadmaps to AI-powered skill assessments and resume analysis, Vidyatej is your all-in-one platform for landing your dream job in tech.
              </p>
            </div>
          </section>

          <section id="features" className="py-20">
            <div className="container mx-auto px-4">
              <div className="section-header text-center mb-16">
                <h2 className="section-title text-3xl md:text-4xl font-headline font-bold mb-4">Our Core Features</h2>
                <p className="section-description text-muted-foreground max-w-xl mx-auto">
                  Powerful tools designed to accelerate your career journey from student to professional.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <div className="card feature-card p-8 rounded-2xl border bg-card hover:border-primary transition-all duration-300">
                    <div className="feature-icon w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 mx-auto text-primary">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                            <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
                        </svg>
                    </div>
                    <h3 className="feature-title text-xl font-headline font-bold mb-3 text-center">Roadmap Generator</h3>
                    <p className="feature-description text-muted-foreground text-center mb-6">Generate a personalized career plan with skills, projects, and a timeline tailored to your goals.</p>
                    <div className="text-center">
                        <Link href="/roadmap" className="feature-link inline-flex items-center text-primary font-semibold hover:gap-2 transition-all">
                            Get Started
                            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>
                        </Link>
                    </div>
                </div>

                <div className="card feature-card p-8 rounded-2xl border bg-card hover:border-primary transition-all duration-300">
                   <div className="feature-icon w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 mx-auto text-primary">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                    </svg>
                  </div>
                  <h3 className="feature-title text-xl font-headline font-bold mb-3 text-center">Resume Analyzer</h3>
                  <p className="feature-description text-muted-foreground text-center mb-6">Get instant AI feedback on your resume to improve its ATS score and overall impact.</p>
                  <div className="text-center">
                    <Link href="/resume-analyzer" className="feature-link inline-flex items-center text-primary font-semibold hover:gap-2 transition-all">
                        Get Started
                        <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="how-it-helps" className="py-20 bg-muted/30">
            <div className="container mx-auto px-4">
              <div className="section-header text-center mb-16">
                <h2 className="section-title text-3xl md:text-4xl font-headline font-bold mb-4">How VidyaTej Helps Students</h2>
                <p className="section-description text-muted-foreground max-w-xl mx-auto">
                  VidyaTej empowers students to take control of their learning journey and career growth through intelligent, personalized guidance.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                 {[
                    { title: "Personalized Skill Roadmap", desc: "VidyaTej analyzes your stream, year of study, and career goal to create a custom learning roadmap just for you.", num: "01", icon: "polygon points='3 11 22 2 13 21 11 13 3 11'" },
                    { title: "Identify and Fill Skill Gaps", desc: "Our AI engine compares your current skills with market expectations for your dream role and highlights what's missing.", num: "02", icon: "path d='M9 11l3 3L22 4' /><path d='M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11'" },
                    { title: "Project-Based Learning", desc: "VidyaTej helps you build real-world projects. Each roadmap includes project ideas to build a strong portfolio.", num: "03", icon: "path d='M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2'" },
                    { title: "Skill Verification", desc: "Take quizzes, submit projects, or upload proof of work to verify your skills and build credibility.", num: "04", icon: "path d='M22 11.08V12a10 10 0 1 1-5.93-9.14' /><polyline points='22 4 12 14.01 9 11.01'" },
                    { title: "Find My Job", desc: "Connect to real job and internship opportunities that match your verified skills and salary goals.", num: "05", icon: "rect x='2' y='7' width='20' height='14' rx='2' ry='2' /><path d='M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16'" },
                    { title: "Continuous Guidance", desc: "Receive motivational nudges, weekly learning goals, and personalized feedback throughout your journey.", num: "06", icon: "path d='M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2'" },
                 ].map((help, i) => (
                    <div key={i} className="card help-card p-6 border rounded-xl bg-card relative overflow-hidden group hover:border-primary transition-all duration-300">
                        <div className="flex justify-between items-start mb-4">
                            <div className="help-icon w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: help.icon }} />
                            </div>
                            <span className="help-number text-4xl font-headline font-bold opacity-10">{help.num}</span>
                        </div>
                        <h3 className="help-title text-lg font-bold mb-2">{help.title}</h3>
                        <p className="help-description text-sm text-muted-foreground">{help.desc}</p>
                    </div>
                 ))}
              </div>

              <div className="special-card mt-16 p-8 rounded-2xl border bg-primary/5 text-center">
                <p className="text-lg font-medium">
                  <strong>In short:</strong> VidyaTej is not just a platform — it&apos;s a mentor, career planner, and skill coach that walks with you from learning your first language to landing your first job.
                </p>
              </div>
            </div>
          </section>
        </main>

        <footer className="py-12 border-t">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div>
                <h4 className="font-headline font-bold mb-4">VidyaTej</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Empowering students to achieve their career dreams through AI-powered guidance.</p>
              </div>
              <div>
                <h4 className="font-headline font-bold mb-4">Quick Links</h4>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li><Link href="/roadmap" className="hover:text-primary transition-colors">Roadmap Generator</Link></li>
                  <li><Link href="/resume-analyzer" className="hover:text-primary transition-colors">Resume Analyzer</Link></li>
                  <li><Link href="/skill-fit-test" className="hover:text-primary transition-colors">Skill Fit Test</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-headline font-bold mb-4">Support</h4>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li><Link href="/roadmap" className="hover:text-primary transition-colors">Getting Started</Link></li>
                  <li><Link href="/resume-analyzer" className="hover:text-primary transition-colors">FAQ</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-headline font-bold mb-4">Connect</h4>
                <ul className="text-sm space-y-3">
                  <li>
                    <a href="mailto:pravachan47@gmail.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                      </svg>
                      Email Us
                    </a>
                  </li>
                  <li>
                    <a href="https://linkedin.com" target="_blank" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect x="2" y="9" width="4" height="12"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                      LinkedIn
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="pt-8 border-t text-center text-sm text-muted-foreground">
              <p>&copy; {currentYear} VidyaTej. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
