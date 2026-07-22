"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { ArrowRight, Github, ExternalLink, Database, Cpu, Cloud, Zap } from "lucide-react";

const projects = [
  {
    title: "AI-Powered Analytics Platform",
    category: "Data Engineering",
    icon: Database,
    description: "Plateforme d'analytics alimentée par l'IA pour l'analyse prédictive en temps réel",
    technologies: ["Python", "Apache Spark", "Kafka", "MLflow", "TensorFlow", "Docker", "Kubernetes"],
    challenges: [
      "Traitement de 10TB de données par jour",
      "Latence < 100ms pour les prédictions",
      "Scalabilité horizontale"
    ],
    results: [
      "Réduction de 40% du temps d'analyse",
      "Précision de 95% sur les prédictions",
      "Coûts réduits de 30%"
    ],
    github: "https://github.com",
    demo: "https://demo.example.com"
  },
  {
    title: "Microservices E-Commerce",
    category: "Software Engineering",
    icon: Cloud,
    description: "Architecture microservices pour une plateforme e-commerce haute disponibilité",
    technologies: ["Node.js", "GraphQL", "Kubernetes", "Redis", "PostgreSQL", "RabbitMQ", "Prometheus"],
    challenges: [
      "Gestion de 10k requêtes/s",
      "Disponibilité 99.99%",
      "Gestion des stocks en temps réel"
    ],
    results: [
      "Scalabilité automatique",
      "Temps de réponse < 50ms",
      "Zero downtime deployment"
    ],
    github: "https://github.com",
    demo: "https://demo.example.com"
  },
  {
    title: "RAG Knowledge Base",
    category: "AI Integration",
    icon: Cpu,
    description: "Base de connaissances avec RAG pour l'assistance intelligente des employés",
    technologies: ["LangChain", "OpenAI", "Pinecone", "FastAPI", "React", "Next.js", "PostgreSQL"],
    challenges: [
      "Indexation de 1M+ documents",
      "Réponses pertinentes en < 2s",
      "Multi-langue support"
    ],
    results: [
      "Réduction de 60% des tickets support",
      "Satisfaction utilisateur 4.8/5",
      "Adoption par 80% des équipes"
    ],
    github: "https://github.com",
    demo: "https://demo.example.com"
  },
  {
    title: "Real-Time Data Pipeline",
    category: "Data Engineering",
    icon: Zap,
    description: "Pipeline de données en temps réel pour le monitoring IoT industriel",
    technologies: ["Apache Kafka", "Flink", "InfluxDB", "Grafana", "Python", "Docker", "Terraform"],
    challenges: [
      "1M+ événements par seconde",
      "Traitement en temps réel",
      "Alertes intelligentes"
    ],
    results: [
      "Détection d'anomalies en < 1s",
      "Réduction de 70% des temps d'arrêt",
      "Économies de 200k€/an"
    ],
    github: "https://github.com",
    demo: "https://demo.example.com"
  }
];

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Projets Réalisés
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Découvrez mes projets concrets démontrant mon expertise en architecture et développement
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:border-primary/50 transition-colors">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <Badge variant="secondary">{project.category}</Badge>
                    </div>
                    <CardTitle className="text-2xl">{project.title}</CardTitle>
                    <CardDescription className="text-base">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-2 text-sm">Technologies</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2 text-sm">Défis</h4>
                      <ul className="space-y-1">
                        {project.challenges.map((challenge) => (
                          <li key={challenge} className="text-sm text-muted-foreground flex items-start">
                            <span className="mr-2">•</span>
                            {challenge}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2 text-sm">Résultats</h4>
                      <ul className="space-y-1">
                        {project.results.map((result) => (
                          <li key={result} className="text-sm text-muted-foreground flex items-start">
                            <span className="mr-2 text-green-500">✓</span>
                            {result}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <Button variant="outline" size="sm" className="flex-1" asChild>
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          GitHub
                        </a>
                      </Button>
                      <Button size="sm" className="flex-1" asChild>
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Démo
                        </a>
                      </Button>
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
