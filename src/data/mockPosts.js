export const CATEGORIES = [
  "Technology",
  "Tutorial",
  "Opinion",
  "Career",
  "Programming",
];

export const CATEGORY_COLORS = {
  Tutorial: {
    bg: "rgba(59,130,246,0.15)",
    color: "#3B82F6",
  },
  Opinion: {
    bg: "rgba(245,158,11,0.15)",
    color: "#F59E0B",
  },
  Career: {
    bg: "rgba(16,185,129,0.15)",
    color: "#10B981",
  },
  Programming: {
    bg: "rgba(139,92,246,0.15)",
    color: "#8B5CF6",
  },
};

export const initialPosts = [
  {
    _id: "1",
    title: "Getting Started with the MERN Stack in 2025",
    excerpt:
      "The MERN stack remains one of the most powerful combinations for fullstack JavaScript. Here we break down each layer and show you how to get a project running from scratch.",
    content:
      "The MERN stack — MongoDB, Express, React, Node.js — lets you write JavaScript across the entire application. In this guide, we explore how each layer works together and how to start building a fullstack project with confidence.",
    author: "Tsamo Tchinda Rooswell",
    category: "Tutorial",
    tags: ["MERN", "React", "MongoDB", "Express"],
    readTime: 7,
    createdAt: "2025-05-01T09:00:00.000Z",
  },
  {
    _id: "2",
    title: "Why JavaScript Still Dominates in 2025",
    excerpt:
      "Despite predictions of its decline, JavaScript is still the most-used language in the world. Here is why that is unlikely to change anytime soon.",
    content:
      "Year after year, Stack Overflow surveys confirm it: JavaScript is the most widely used programming language in the world. Its ecosystem, community and flexibility still make it the default choice for modern web products.",
    author: "Tsamo Tchinda Rooswell",
    category: "Opinion",
    tags: ["JavaScript", "Career", "Web Development"],
    readTime: 5,
    createdAt: "2025-04-22T14:30:00.000Z",
  },
  {
    _id: "3",
    title: "Building a Career in Tech from Africa: A Practical Guide",
    excerpt:
      "The global tech industry has no borders. Developers in Cameroon, Nigeria, and Kenya are landing remote roles and making impact on the world stage.",
    content:
      "The narrative that world-class tech careers are reserved for Silicon Valley is simply wrong in 2025. With the right mindset, portfolio, and communication, developers from Africa can build strong global careers.",
    author: "Tsamo Tchinda Rooswell",
    category: "Career",
    tags: ["Career", "Africa", "Remote Work"],
    readTime: 9,
    createdAt: "2025-04-08T08:00:00.000Z",
  },
  {
    _id: "4",
    title: "React State Management: When to Use What",
    excerpt:
      "useState, useContext, Zustand, React Query — the React ecosystem has many options. This article helps you choose the right tool for each situation.",
    content:
      "State management is one of the most debated topics in React development. The right tool depends on scope, complexity, and the amount of shared state your app needs.",
    author: "Tsamo Tchinda Rooswell",
    category: "Programming",
    tags: ["React", "State", "Zustand"],
    readTime: 8,
    createdAt: "2025-04-15T10:00:00.000Z",
  },
];
