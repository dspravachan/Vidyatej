'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  FileText,
  FlaskConical,
  Briefcase,
  Sparkles,
  Map,
  SearchCheck,
  BadgeCheck,
  ChevronRight,
  Menu,
  X,
  Github,
  Linkedin,
  Mail
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

// --- Components ---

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
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-sm border-b' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 text-2xl font-bold font-headline">
            <Sparkles className="w-8 h-8 text-primary" />
            <span>VidyaTej</span>
          </Link>
          
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="text-muted-foreground hover:text-foreground transition-colors">{link.name}</a>
              </li>
            ))}
          </ul>
          
          <div className="hidden md:flex">
             <Link href="/roadmap">
                <Button>
                  Get Started <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-background border-b">
          <div className="px-4 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-muted-foreground hover:text-foreground block px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <Link href="/roadmap" className="w-full mt-2 block">
                <Button className="w-full">Get Started</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

const AppFooter = () => (
  <footer className="border-t mt-20">
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="footer-section">
          <h4 className="font-headline text-lg font-semibold mb-4">VidyaTej</h4>
          <p className="text-muted-foreground text-sm">Empowering students to achieve their career dreams through AI-powered guidance.</p>
        </div>
        <div className="footer-section">
          <h4 className="font-headline text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#features" className="text-muted-foreground hover:text-primary transition-colors">Features</a></li>
            <li><a href="#how-it-helps" className="text-muted-foreground hover:text-primary transition-colors">How It Helps</a></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4 className="font-headline text-lg font-semibold mb-4">Resources</h4>
           <ul className="space-y-2 text-sm">
            <li><Link href="/roadmap" className="text-muted-foreground hover:text-primary transition-colors">Roadmap Generator</Link></li>
            <li><Link href="/roadmap" className="text-muted-foreground hover:text-primary transition-colors">SkillFit Test</Link></li>
            <li><Link href="/roadmap" className="text-muted-foreground hover:text-primary transition-colors">Resume Analyzer</Link></li>
          </ul>
        </div>
        <div className="footer-section">
          <h4 className="font-headline text-lg font-semibold mb-4">Connect</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="mailto:pravachan47@gmail.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <Mail size={16} /> pravachan47@gmail.com
            </a></li>
            <li><a href="https://www.linkedin.com/in/pravachan-d-s-0a615136a/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <Linkedin size={16} /> LinkedIn
            </a></li>
            <li><a href="https://github.com/Pravachan-D-S" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <Github size={16} /> GitHub
            </a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom border-t mt-8 pt-6 text-center">
        <p className="text-sm text-muted-foreground">&copy; {new Date().getFullYear()} VidyaTej. All rights reserved.</p>
      </div>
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
    <div className="flex flex-col min-h-screen">
      <Navigation />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 text-center">
             <div className="absolute inset-0 -z-10 h-full w-full bg-background bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
            <div className="absolute left-0 top-0 -z-10 h-2/3 w-full bg-[radial-gradient(circle_500px_at_50%_200px,#3e3e7a30,transparent)]"></div>

          <div className="container mx-auto px-4">
            <span className="inline-block mb-6 px-3 py-1 text-sm font-medium rounded-full border border-primary/30 bg-primary/10 text-primary">
             🚀 The Future of Career Planning is Here
            </span>
            
            <h1 className="text-4xl md:text-6xl font-extrabold font-headline mb-6 tracking-tighter">
              Your AI Career Guide <br />
              <span className="bg-gradient-to-r from-primary to-accent-custom bg-clip-text text-transparent">Igniting Bright Futures</span>
            </h1>
            
            <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-10">
              From personalized roadmaps to AI-powered skill assessments and resume analysis, 
              Vidyatej is your all-in-one platform for landing your dream job in tech.
            </p>

            <Link href="/roadmap">
                <Button size="lg">
                    Start Your Journey for Free
                    <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-extrabold font-headline">Our Core Features</h2>
              <p className="max-w-2xl mx-auto mt-4 text-muted-foreground">
                Powerful tools designed to accelerate your career journey from student to professional.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
        <section id="how-it-helps" className="py-20 bg-card border-y">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-extrabold font-headline">How VidyaTej Helps Students</h2>
                <p className="max-w-3xl mx-auto mt-4 text-muted-foreground">
                    VidyaTej empowers students to take control of their learning journey and career 
                    growth through intelligent, personalized guidance.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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

            <Card className="mt-16 bg-primary/10 border-primary/20 p-8 text-center">
              <p className="text-xl font-medium">
                <strong>In short:</strong> VidyaTej is not just a platform — it's a mentor, career planner, and skill 
                coach that walks with you from learning your first language to landing your first job.
              </p>
            </Card>
          </div>
        </section>
      </main>
      <AppFooter />
    </div>
  );
}

// --- Subcomponents ---

const FeatureCard = ({ icon, title, description }: { icon: React.ReactElement; title: string; description: string; }) => (
    <Card className="text-center p-8 flex flex-col items-center group hover:border-primary transition-all duration-300 transform hover:-translate-y-2">
        <div className="mb-6 bg-primary/10 p-4 rounded-full group-hover:bg-primary transition-all duration-300">
            {React.cloneElement(icon, { size: 32, className: "text-primary group-hover:text-primary-foreground" })}
        </div>
        <h3 className="text-xl font-bold font-headline mb-3">{title}</h3>
        <p className="text-muted-foreground flex-grow mb-6">{description}</p>
        <Link href="/roadmap" className="text-sm font-semibold text-primary hover:underline flex items-center">
            Get Started <ChevronRight size={16} className="ml-1"/>
        </Link>
    </Card>
);

const HelpCard = ({ number, icon, title, description }: { number: string; icon: React.ReactElement; title: string; description: string; }) => (
    <Card className="p-6 relative overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-primary/10 border rounded-lg">
          {React.cloneElement(icon, { size: 28, className: "text-primary" })}
        </div>
        <span className="absolute -top-2 -right-2 text-7xl font-extrabold text-foreground/5 opacity-50">{number}</span>
      </div>
      <h3 className="text-lg font-bold font-headline mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </Card>
);
