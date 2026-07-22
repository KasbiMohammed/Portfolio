# Portfolio Professionnel - Kasbi Mohammed

Portfolio premium pour Software Engineer et Data Engineer, conçu avec Next.js 14, TypeScript, TailwindCSS et shadcn/ui.

## 🚀 Technologies Utilisées

- **Framework**: Next.js 14 (App Router)
- **Langage**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Observability**: React Intersection Observer

## 📋 Prérequis

- Node.js 18+ 
- npm ou yarn

## 🛠️ Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Construire pour la production
npm run build

# Démarrer le serveur de production
npm start
```

## 📁 Structure du Projet

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── ui/              # Composants UI réutilisables
│   │   ├── Navigation.tsx   # Barre de navigation
│   │   ├── Hero.tsx         # Section hero
│   │   ├── SoftwareEngineering.tsx
│   │   ├── DataEngineering.tsx
│   │   ├── Projects.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   └── lib/
│       └── utils.ts
├── public/                  # Assets statiques
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── next.config.mjs
```

## 🎨 Fonctionnalités

### Sections Principales

1. **Hero Section**: Présentation impactante avec animations
2. **Software Engineering**: Showcase des compétences en développement logiciel
3. **Data Engineering**: Présentation des compétences en ingénierie des données
4. **Projets**: Portfolio de projets détaillés avec architecture et résultats
5. **Contact**: Formulaire de contact et liens vers les réseaux sociaux

### Compétences Mises en Avant

#### Software Engineering
- AI-Assisted Development & AI Agent Engineering
- Microservices & Clean Architecture
- Domain Driven Design (DDD) & Event Driven Architecture
- Cloud Native Applications & Serverless Computing
- CI/CD & DevSecOps
- Observability & Monitoring
- Testing & Performance Optimization

#### Data Engineering
- ETL/ELT & Data Pipelines
- Apache Airflow, dbt, Spark & Kafka
- Lakehouse Architecture (Delta Lake, Iceberg)
- Cloud Data Platforms (Snowflake, Databricks, BigQuery)
- Data Governance & Data Quality
- MLOps & Analytics Engineering
- Infrastructure as Code

### Design

- **Thème**: Dark mode par défaut avec design premium
- **Responsive**: Optimisé pour mobile, tablette et desktop
- **Animations**: Transitions fluides avec Framer Motion
- **Accessibilité**: Conforme aux standards WCAG
- **Performance**: Optimisé pour le chargement rapide

## 🚀 Déploiement

### Vercel (Recommandé)

```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer
vercel
```

### Autres Plateformes

Le projet peut être déployé sur:
- Netlify
- AWS Amplify
- Google Cloud Run
- Digital Ocean App Platform

## 📝 Personnalisation

### Informations Personnelles

Modifier les fichiers suivants pour personnaliser le portfolio:

- `src/app/layout.tsx`: Métadonnées SEO
- `src/components/Hero.tsx`: Nom et description
- `src/components/Projects.tsx`: Projets et liens
- `src/components/Contact.tsx`: Coordonnées

### Couleurs et Thème

Les couleurs sont définies dans `src/app/globals.css` et `tailwind.config.ts`.

## 🔧 Configuration

### TypeScript

Le projet utilise TypeScript avec des configurations strictes pour la sécurité des types.

### ESLint

ESLint est configuré avec les règles Next.js recommandées.

### TailwindCSS

La configuration Tailwind est personnalisée avec des variables CSS pour un thème cohérent.

## 📄 License

Ce projet est sous license MIT.

## 👤 Auteur

**Kasbi Mohammed** - Software & Data Engineer

---

Conçu avec ❤️ pour démontrer une expertise en Software Engineering et Data Engineering
