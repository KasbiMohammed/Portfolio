"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { 
  Cpu, 
  Database, 
  Cloud, 
  GitBranch, 
  Shield, 
  Zap,
  Code2,
  Globe,
  Lock,
  Activity,
  TestTube,
  Rocket,
  Brain
} from "lucide-react";

const skillCategories = [
  {
    title: "AI & Modern Development",
    icon: Brain,
    skills: [
      "AI-Assisted Development",
      "AI Agent Engineering",
      "LLM APIs",
      "RAG Applications",
      "MCP (Model Context Protocol)",
      "Context Engineering"
    ],
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Architecture & Design",
    icon: GitBranch,
    skills: [
      "Clean Architecture",
      "Domain Driven Design (DDD)",
      "Event Driven Architecture",
      "CQRS",
      "Design Patterns",
      "System Design",
      "Microservices"
    ],
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "API & Backend",
    icon: Code2,
    skills: [
      "REST API",
      "GraphQL",
      "Backend Engineering",
      "API Design",
      "Distributed Systems",
      "Real-Time Applications",
      "WebSockets"
    ],
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    skills: [
      "Cloud Native Applications",
      "Serverless Computing",
      "Edge Computing",
      "Docker",
      "Kubernetes",
      "CI/CD",
      "GitHub Actions",
      "GitLab CI"
    ],
    color: "from-orange-500 to-red-500"
  },
  {
    title: "Security & Observability",
    icon: Shield,
    skills: [
      "DevSecOps",
      "OAuth2",
      "JWT",
      "Security Best Practices",
      "OpenTelemetry",
      "Grafana",
      "Prometheus",
      "Logging",
      "Monitoring"
    ],
    color: "from-red-500 to-rose-500"
  },
  {
    title: "Testing & Performance",
    icon: TestTube,
    skills: [
      "Unit Testing",
      "Integration Testing",
      "End-to-End Testing",
      "Performance Optimization",
      "Responsive Design",
      "Accessibility",
      "Progressive Web Apps",
      "SEO"
    ],
    color: "from-yellow-500 to-amber-500"
  }
];

export default function SoftwareEngineering() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="software" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Software Engineering
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Conception et développement d'applications modernes, scalables et sécurisées
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                    <CardDescription>
                      {category.skills.length} compétences clés
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
