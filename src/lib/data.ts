import type { PortfolioData } from '@/lib/types';
import { Github, Linkedin, Twitter } from 'lucide-react';

export const portfolioData: PortfolioData = {
  nav: [
    { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ],
  hero: {
    name: 'Jane Doe',
    title: 'Creative Developer & 3D Artist',
    description: 'I build immersive and beautiful web applications with a focus on user experience and cutting-edge technology.',
    callToAction: 'View My Work',
  },
  projects: [
    {
      title: 'Project Neptune',
      description: 'An interactive 3D solar system visualization built with Three.js and React. Users can explore planets and learn fun facts.',
      tags: ['Three.js', 'React', 'TypeScript', 'Vite'],
      image: 'project-1',
      liveUrl: '#',
      repoUrl: '#',
    },
    {
      title: 'QuantumLeap AI',
      description: 'A platform for running and visualizing quantum computing algorithms. Features a sleek, futuristic UI and real-time data processing.',
      tags: ['Next.js', 'Tailwind CSS', 'Chart.js', 'Server Actions'],
      image: 'project-2',
      liveUrl: '#',
      repoUrl: '#',
    },
    {
      title: 'DataWeave Dashboard',
      description: 'A comprehensive data analytics dashboard for a fictional company, providing insights into sales, marketing, and user engagement.',
      tags: ['React', 'Shadcn UI', 'Recharts', 'Zod'],
      image: 'project-3',
      liveUrl: '#',
      repoUrl: '#',
    },
    {
      title: 'CyberAuth',
      description: 'A secure authentication service provider with multi-factor authentication and biometric login capabilities, built for developers.',
      tags: ['Go', 'PostgreSQL', 'Docker', 'gRPC'],
      image: 'project-4',
      liveUrl: '#',
      repoUrl: '#',
    },
  ],
  about: {
    description: "I'm a passionate developer with a knack for creating stunning visual experiences. My journey into tech started with a fascination for video games, which evolved into a love for web development and 3D graphics. I thrive on solving complex problems and turning ideas into reality. When I'm not coding, you can find me exploring virtual worlds or creating digital art.",
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'Three.js / WebGL', level: 90 },
      { name: 'TypeScript', level: 85 },
      { name: 'Node.js', level: 80 },
      { name: 'UI/UX Design', level: 88 },
      { name: 'GraphQL', level: 75 },
    ],
  },
  education: [
    {
      institution: 'University of Digital Arts',
      degree: 'M.Sc. in Interactive Technology',
      period: '2020 - 2022',
    },
    {
      institution: 'State University of Technology',
      degree: 'B.Sc. in Computer Science',
      period: '2016 - 2020',
    },
  ],
  contact: {
    title: "Let's Create Together",
    description: "Have a project in mind or just want to say hello? My inbox is always open. I'll get back to you as soon as possible.",
    socials: [
      { name: 'GitHub', url: '#', icon: Github },
      { name: 'LinkedIn', url: '#', icon: Linkedin },
      { name: 'Twitter', url: '#', icon: Twitter },
    ],
  },
};
