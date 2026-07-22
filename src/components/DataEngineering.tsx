"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { 
  Database, 
  Workflow, 
  Cloud, 
  BarChart3,
  GitBranch,
  Shield,
  Cpu,
  Layers,
  FileText,
  Settings
} from "lucide-react";

const skillCategories = [
  {
    title: "Data Processing & Pipelines",
    icon: Workflow,
    skills: [
      "ETL",
      "ELT",
      "Data Pipelines",
      "Apache Airflow",
      "dbt",
      "Apache Spark",
      "PySpark",
      "Kafka",
      "Streaming Data",
      "Batch Processing"
    ],
    color: "from-blue-500 to-indigo-500"
  },
  {
    title: "Data Architecture",
    icon: Layers,
    skills: [
      "Lakehouse Architecture",
      "Data Lake",
      "Data Warehouse",
      "Delta Lake",
      "Apache Iceberg",
      "Data Modeling",
      "SQL avancé",
      "Python"
    ],
    color: "from-purple-500 to-violet-500"
  },
  {
    title: "Cloud Data Platforms",
    icon: Cloud,
    skills: [
      "Snowflake",
      "Databricks",
      "BigQuery",
      "AWS",
      "Azure",
      "Google Cloud",
      "Feature Store",
      "MLOps",
      "ML Pipelines"
    ],
    color: "from-cyan-500 to-blue-500"
  },
  {
    title: "Data Governance",
    icon: Shield,
    skills: [
      "Data Governance",
      "Data Quality",
      "Data Contracts",
      "Data Catalog",
      "Metadata Management",
      "Data Lineage"
    ],
    color: "from-green-500 to-teal-500"
  },
  {
    title: "Analytics & Visualization",
    icon: BarChart3,
    skills: [
      "Analytics Engineering",
      "Power BI",
      "Grafana",
      "Monitoring",
      "Tableaux de bord",
      "Indicateurs métiers"
    ],
    color: "from-orange-500 to-amber-500"
  },
  {
    title: "Infrastructure & Automation",
    icon: Settings,
    skills: [
      "Docker",
      "Kubernetes",
      "Terraform",
      "Infrastructure as Code",
      "CI/CD pour les pipelines de données",
      "AI-Native Data Platforms",
      "Agentic Data Engineering",
      "Context Engineering"
    ],
    color: "from-red-500 to-pink-500"
  }
];

export default function DataEngineering() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <section id="data" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Data Engineering
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Construction de pipelines de données modernes et de plateformes analytics à grande échelle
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
