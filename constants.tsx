
import React from 'react';
import { Project, SkillCategory, Experience } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce Cloud Engine",
    description: "A high-performance headless commerce platform built for scalability and speed.",
    image: "https://picsum.photos/seed/shop/800/500",
    tags: ["React", "Node.js", "Redis", "AWS"],
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 2,
    title: "AI Analytics Dashboard",
    description: "Real-time data visualization platform with integrated machine learning insights.",
    image: "https://picsum.photos/seed/ai/800/500",
    tags: ["TypeScript", "Python", "D3.js", "FastAPI"],
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: 3,
    title: "Fintech Mobile Wallet",
    description: "Secure digital banking application with biometric authentication and real-time alerts.",
    image: "https://picsum.photos/seed/bank/800/500",
    tags: ["React Native", "Firebase", "Stripe API"],
    demoUrl: "#",
    repoUrl: "#"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Framer Motion", "Vue 3"]
  },
  {
    title: "Backend",
    skills: ["Node.js", "Python", "PostgreSQL", "Redis", "GraphQL", "Go"]
  },
  {
    title: "DevOps & Tools",
    skills: ["Docker", "Kubernetes", "Git", "CI/CD", "Terraform", "Google Cloud"]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    company: "Tech Giant Corp",
    role: "Senior Fullstack Engineer",
    period: "2021 - Present",
    description: [
      "Leading a team of 5 developers to overhaul the core banking infrastructure.",
      "Improved platform performance by 40% using specialized caching strategies.",
      "Architected the micro-frontend migration strategy using Module Federation."
    ]
  },
  {
    id: 2,
    company: "Startup Lab",
    role: "Product Engineer",
    period: "2019 - 2021",
    description: [
      "Built and launched the first iteration of the MVP in just 3 months.",
      "Integrated complex third-party APIs for real-time logistics tracking.",
      "Scaled user base from 0 to 50k monthly active users."
    ]
  },
  {
    id: 3,
    company: "Creative Studio",
    role: "Junior Web Developer",
    period: "2017 - 2019",
    description: [
      "Developed interactive websites for international luxury brands.",
      "Maintained 20+ WordPress and React-based applications.",
      "Collaborated closely with UX designers to implement pixel-perfect designs."
    ]
  }
];
