'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import './home.css';

export default function HomePage() {
  const dotCanvasRef = useRef<HTMLCanvasElement>(null);
  const navbarRef = useRef<HTMLElement>(null);
  const scrollProgressRef = useRef<HTMLDivElement>(null);
  const [currentYear, setCurrentYear] = useState<string>('');

  useEffect(() => {
    // Set current year via state to avoid direct DOM manipulation and hydration errors
    setCurrentYear(new Date().getFullYear().toString());

    // Scroll Progress Bar
    const scrollProgress = scrollProgressRef.current;
    if (!scrollProgress) return;

    const updateScrollProgress = () => {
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
    const dotCount = 100;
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
        if (!ctx) return;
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
    if (!navbar) return;
    const handleScroll = () => {
      if (window.scrollY > 20) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);

    // Intersection Observer
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px',
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 100);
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
    <div className="home-root">
      <div className="scroll-progress" ref={scrollProgressRef}></div>
      <div className="gradient-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>
      <canvas id="dotCanvas" ref={dotCanvasRef}></canvas>

      <div className="content-wrapper">
        <nav id="navbar" ref={navbarRef}>
          <div className="nav-container">
            <div className="nav-content">
              <Link href="/" className="logo">
                  <svg className="logo-svg" width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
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
                          <linearGradient id="cap-gradient" x1="0.5" y1="0" x2="0.5" y2="1">
                              <stop stopColor="#B0B5C0" />
                              <stop offset="1" stopColor="#8D97A5" />
                          </linearGradient>
                          <linearGradient id="book-gradient" x1="0.5" y1="0" x2="0.5" y2="1">
                              <stop stopColor="#CFD8DC" />
                              <stop offset="1" stopColor="#B0BEC5" />
                          </linearGradient>
                      </defs>
                      <circle cx="20" cy="20" r="19.5" fill="url(#outer-glow)" />
                      <circle cx="20" cy="20" r="18" stroke="#6366f1" strokeWidth="1.5" />
                      <circle cx="20" cy="20" r="16" stroke="rgba(99, 102, 241, 0.5)" strokeWidth="0.5" />
                      <path d="M7 29C11 25 14 24 20 24C26 24 29 25 33 29L20 32L7 29Z" fill="url(#book-gradient)" />
                      <path d="M7 29C11 25 14 24 20 24C26 24 29 25 33 29" stroke="#90A4AE" strokeWidth="0.5" fill="none" />
                      <path d="M20 24V32" stroke="#90A4AE" strokeWidth="0.5" />
                      <path d="M13 24C10 22 8 18 9.5 14C11 10 15 11 15 11" stroke="#6366f1" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M27 24C30 22 32 18 30.5 14C29 10 25 11 25 11" stroke="#6366f1" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M10 18L20 15L30 18L20 21L10 18Z" fill="url(#cap-gradient)" stroke="#78909C" strokeWidth="0.5" />
                      <g stroke="#43D5FF" strokeWidth="0.8" fill="none">
                          <path d="M20 16.5C17.5 16.5 16 18 16 20C16 22 17 23 18.5 23H21.5C23 23 24 22 24 20C24 18 22.5 16.5 20 16.5Z" />
                          <path d="M20 16.5V23" />
                          <path d="M18 18.5C18.5 19 18.5 20 18 20.5" />
                          <path d="M22 18.5C21.5 19 21.5 20 22 20.5" />
                          <path d="M17 21.5C18 22 19 22 20 21.5" />
                      </g>
                      <path d="M20 9C21.5 10.5 21.5 12.5 20 14C18.5 12.5 18.5 10.5 20 9Z" fill="url(#flame-gradient)" />
                      <path d="M20 9L19 7" stroke="#43D5FF" strokeWidth="1" strokeLinecap="round" />
                      <path d="M20 9L21 7" stroke="#43D5FF" strokeWidth="1" strokeLinecap="round" />
                      <path d="M20 9L18 8" stroke="#43D5FF" strokeWidth="1" strokeLinecap="round" />
                      <path d="M20 9L22 8" stroke="#43D5FF" strokeWidth="1" strokeLinecap="round" />
                  </svg>
                  <span>Vidyatej</span>
              </Link>
            </div>
          </div>
        </nav>

        <main>
          <section className="hero">
            <div className="hero-bg-grid"></div>
            <div className="hero-bg-radial"></div>
            <div className="container">
              <span className="hero-badge">🚀 The Future of Career Planning is Here</span>
              <h1 className="hero-title">
                Your AI Career Guide <br />
                <span className="gradient-text">Igniting Bright Futures</span>
              </h1>
              <p className="hero-description">
                From personalized roadmaps to AI-powered skill assessments and resume analysis, Vidyatej is your all-in-one platform for landing your dream job in tech.
              </p>
            </div>
          </section>

          <section id="features">
            <div className="container">
              <div className="section-header">
                <h2 className="section-title">Our Core Features</h2>
                <p className="section-description">
                  Powerful tools designed to accelerate your career journey from student to professional.
                </p>
              </div>

              <div className="grid grid-cols-1 md-grid-cols-2" style={{maxWidth: '40rem', margin: '0 auto'}}>
                <div className="card feature-card">
                    <div className="feature-icon">
                        <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                            <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
                        </svg>
                    </div>
                    <h3 className="feature-title">Roadmap Generator</h3>
                    <p className="feature-description">Generate a personalized career plan with skills, projects, and a timeline tailored to your goals.</p>
                    <Link href="/roadmap" className="feature-link">
                        Get Started
                        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                    </Link>
                </div>

                <div className="card feature-card">
                   <div className="feature-icon">
                    <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                        <polyline points="14 2 14 8 20 8"></polyline>
                        <line x1="16" y1="13" x2="8" y2="13"></line>
                        <line x1="16" y1="17" x2="8" y2="17"></line>
                        <line x1="10" y1="9" x2="8" y2="9"></line>
                    </svg>
                  </div>
                  <h3 className="feature-title">Resume Analyzer</h3>
                  <p className="feature-description">Get instant AI feedback on your resume to improve its ATS score and overall impact.</p>
                  <Link href="/resume-analyzer" className="feature-link">
                    Get Started
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section id="how-it-helps" className="bg-card">
            <div className="container">
              <div className="section-header">
                <h2 className="section-title">How VidyaTej Helps Students</h2>
                <p className="section-description">
                  VidyaTej empowers students to take control of their learning journey and career growth through intelligent, personalized guidance.
                </p>
              </div>

              <div className="grid grid-cols-1 md-grid-cols-2 lg-grid-cols-3">
                 <div className="card help-card">
                    <div className="help-card-header">
                        <div className="help-icon">
                            <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
                            </svg>
                        </div>
                        <span className="help-number">01</span>
                    </div>
                    <h3 className="help-title">Personalized Skill Roadmap</h3>
                    <p className="help-description">VidyaTej analyzes your stream, year of study, and career goal to create a custom learning roadmap just for you.</p>
                </div>

                <div className="card help-card">
                    <div className="help-card-header">
                        <div className="help-icon">
                            <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                <path d="M9 11l3 3L22 4"></path>
                                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
                            </svg>
                        </div>
                        <span className="help-number">02</span>
                    </div>
                    <h3 className="help-title">Identify and Fill Skill Gaps</h3>
                    <p className="help-description">Our AI engine compares your current skills with market expectations for your dream role and highlights what&apos;s missing.</p>
                </div>

                <div className="card help-card">
                    <div className="help-card-header">
                        <div className="help-icon">
                            <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                <path d="M10 2v7.527a2 2 0 0 1-.211.896L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45l-5.069-10.127A2 2 0 0 1 14 9.527V2"></path>
                                <path d="M8.5 2h7"></path>
                                <path d="M7 16h10"></path>
                            </svg>
                        </div>
                        <span className="help-number">03</span>
                    </div>
                    <h3 className="help-title">Project-Based Learning</h3>
                    <p className="help-description">VidyaTej helps you build real-world projects. Each roadmap includes project ideas to build a strong portfolio.</p>
                </div>

                <div className="card help-card">
                    <div className="help-card-header">
                        <div className="help-icon">
                            <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                <polyline points="22 4 12 14.01 9 11.01"></polyline>
                            </svg>
                        </div>
                        <span className="help-number">04</span>
                    </div>
                    <h3 className="help-title">Skill Verification</h3>
                    <p className="help-description">Take quizzes, submit projects, or upload proof of work to verify your skills and build credibility.</p>
                </div>

                <div className="card help-card">
                    <div className="help-card-header">
                        <div className="help-icon">
                            <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                            </svg>
                        </div>
                        <span className="help-number">05</span>
                    </div>
                    <h3 className="help-title">Find My Job</h3>
                    <p className="help-description">Connect to real job and internship opportunities that match your verified skills and salary goals.</p>
                </div>

                <div className="card help-card">
                    <div className="help-card-header">
                        <div className="help-icon">
                            <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                            </svg>
                        </div>
                        <span className="help-number">06</span>
                    </div>
                    <h3 className="help-title">Continuous Guidance</h3>
                    <p className="help-description">Receive motivational nudges, weekly learning goals, and personalized feedback throughout your journey.</p>
                </div>
              </div>

              <div className="card special-card">
                <p>
                  <strong>In short:</strong> VidyaTej is not just a platform — it&apos;s a mentor, career planner, and skill coach that walks with you from learning your first language to landing your first job.
                </p>
              </div>
            </div>
          </section>
        </main>

        <footer>
          <div className="container footer-container">
            <div className="footer-grid">
              <div className="footer-section">
                <h4>VidyaTej</h4>
                <p>Empowering students to achieve their career dreams through AI-powered guidance.</p>
              </div>
              <div className="footer-section">
                <h4>Quick Links</h4>
                <ul>
                  <li><Link href="/roadmap">Roadmap Generator</Link></li>
                  <li><Link href="/resume-analyzer">Resume Analyzer</Link></li>
                </ul>
              </div>
              <div className="footer-section">
                <h4>Resources</h4>
                <ul>
                  <li><Link href="/roadmap">Roadmap Generator</Link></li>
                  <li><Link href="/resume-analyzer">Resume Analyzer</Link></li>
                </ul>
              </div>
              <div className="footer-section">
                <h4>Connect</h4>
                <ul>
                  <li>
                    <a href="mailto:pravachan47@gmail.com">
                      <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                      </svg>
                      pravachan47@gmail.com
                    </a>
                  </li>
                  <li>
                    <a href="https://www.linkedin.com/in/pravachan-d-s-0a615136a/" target="_blank" rel="noopener noreferrer">
                      <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect x="2" y="9" width="4" height="12"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                      </svg>
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a href="https://github.com/Pravachan-D-S" target="_blank" rel="noopener noreferrer">
                      <svg fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                      </svg>
                      GitHub
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <p>&copy; {currentYear || '2025'} VidyaTej. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
