import { profile } from "./profile";

export const education = {
  degree: "Bachelor of Computer Engineering",
  university: "Iran University of Science and Technology",
  thesis: "Edge-Cloud Task Offloading Using Multi-Agent Reinforcement Learning",
  description:
    "My thesis explores how agents can allocate tasks between edge and cloud resources as conditions change. It brings together adaptive task allocation, resource management, and agent clustering using multi-agent reinforcement learning.",
  criteria: ["Latency", "Task drop rate"],
  repository:
    profile.github + "/Clustering-based-MARL-Offloading-in-Edge-Computing",
};

export const experience: {
  role: string;
  organization?: string;
  dates?: string;
  description?: string;
}[] = [
  {
    role: profile.role,
    organization: "Sina Specialized Artificial Intelligence Holding", // Provisional English name
    dates: "November 2026 – Present",
    description:
      "Developing applied AI solutions and integrating AI capabilities into software applications.",
  },
  { role: "Python Instructor" },
  { role: "Teaching Assistant" },
];

export const paper = {
  title:
    "An Artificial Bee Colony Algorithm for the Multidimensional Knapsack Problem: Using Design of Experiments for Parameter Tuning",
  journal: "International Journal of Applied Metaheuristic Computing",
  year: 2024,
  authors: profile.name + " and M. Y. S. Valizadeh",
  category: "Combinatorial optimization",
  description:
    "The multidimensional knapsack problem asks which items to select to maximize value while respecting several resource limits. This paper investigates how to tune an artificial bee colony algorithm for that problem using design of experiments.",
  url: "https://www.igi-global.com/article/an-artificial-bee-colony-algorithm-for-the-multidimensional-knapsack-problem/350225",
};

export const interests = [
  "Applied Artificial Intelligence",
  "Multi-Agent Reinforcement Learning",
  "Optimization",
  "Intelligent Systems",
  "Information Retrieval",
];
