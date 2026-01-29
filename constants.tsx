import { Course, CourseLevel, CourseType, AITool, User } from './types';
import { BookOpen, PenTool, BarChart3, Image, Video, Calculator } from 'lucide-react';

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    name: 'Sophie Martin',
    email: 'etudiant@ia-agui.com',
    company: 'TechCorp Ivoire',
    role: 'student',
    enrolledCourses: ['c1'],
    avatar: 'S'
  },
  {
    id: 'u2',
    name: 'Prof. Jean Kouassi',
    email: 'prof@ia-agui.com',
    company: 'IA AGUI Academy',
    role: 'instructor',
    enrolledCourses: ['c1', 'c2', 'c3'], // Instructors can access all
    avatar: 'J'
  },
  {
    id: 'u3',
    name: 'Admin Système',
    email: 'admin@ia-agui.com',
    company: 'IA AGUI HQ',
    role: 'admin',
    enrolledCourses: ['c1', 'c2', 'c3'], // Admins can access all
    avatar: 'A'
  }
];

export const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Fondations de l\'IA Marketing',
    description: 'Comprendre les bases de l\'IA générative et ses applications concrètes pour le marketing digital moderne.',
    thumbnail: 'https://picsum.photos/800/450?grayscale',
    level: CourseLevel.BEGINNER,
    type: CourseType.FREE,
    price: 0,
    duration: '2h 30min',
    tags: ['Fondamentaux', 'ChatGPT', 'Prompt Engineering'],
    instructor: 'Jean Kouassi',
    modules: [
      {
        id: 'm1',
        title: 'Introduction à l\'IA Générative',
        lessons: [
          {
            id: 'l1',
            title: 'Qu\'est-ce que l\'IA générative ?',
            duration: '10:00',
            isCompleted: true,
            isLocked: false,
            content: `
              <h3>Introduction</h3>
              <p>L'intelligence artificielle générative (IAG) est un type d'IA capable de créer de nouveaux contenus originaux, tels que du texte, des images, de l'audio et de la vidéo, en réponse à des instructions (prompts).</p>
              <h3>Points clés</h3>
              <ul class="list-disc pl-5 my-4">
                <li>Différence entre IA discriminative (classer) et générative (créer).</li>
                <li>Les LLM (Large Language Models) comme GPT-4.</li>
                <li>Impact sur la productivité marketing.</li>
              </ul>
              <div class="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                <strong>Le saviez-vous ?</strong> 73% des équipes marketing utilisent déjà des outils d'IA pour rédiger des ébauches de contenu.
              </div>
            `,
            resources: [{ name: 'Glossaire IA.pdf', url: '#', type: 'PDF' }]
          },
          {
            id: 'l2',
            title: 'Le Prompt Engineering de base',
            duration: '15:00',
            isCompleted: false,
            isLocked: false,
            content: `
              <h3>La structure d'un bon prompt</h3>
              <p>Pour obtenir de bons résultats, soyez précis. Utilisez la structure <strong>ACTF</strong> :</p>
              <ul class="list-disc pl-5 my-4">
                <li><strong>A</strong>gir comme (Rôle)</li>
                <li><strong>C</strong>ontexte (Situation)</li>
                <li><strong>T</strong>âche (Action précise)</li>
                <li><strong>F</strong>ormat (Tableau, Liste, Email...)</li>
              </ul>
              <p>Exemple : "Agis comme un expert SEO. Pour un site de chaussures de sport, donne-moi 5 idées d'articles de blog. Format : Tableau avec Titre et Mots-clés."</p>
            `,
            resources: [{ name: 'Cheatsheet Prompts.pdf', url: '#', type: 'PDF' }]
          }
        ]
      }
    ]
  },
  {
    id: 'c2',
    title: 'Création de Contenu Avancée',
    description: 'Maîtrisez Midjourney pour les visuels et Claude/GPT-4 pour la rédaction de campagnes complètes.',
    thumbnail: 'https://picsum.photos/800/450?blur=2',
    level: CourseLevel.ADVANCED,
    type: CourseType.PAID,
    price: 7500,
    duration: '5h 00min',
    tags: ['Midjourney', 'Copywriting', 'Campagnes 360'],
    instructor: 'Amina Diop',
    modules: [
      {
        id: 'm2',
        title: 'Maîtriser Midjourney v6',
        lessons: [
          { 
            id: 'l3', 
            title: 'Paramètres avancés (--s, --c)', 
            duration: '20:00', 
            isCompleted: false, 
            isLocked: true, 
            content: `
              <h3>Aller plus loin que le prompt basique</h3>
              <p>Midjourney offre des paramètres puissants pour contrôler le style :</p>
              <ul class="list-disc pl-5 my-4">
                <li><strong>--stylize (0-1000)</strong> : Définit la liberté artistique de l'IA.</li>
                <li><strong>--chaos (0-100)</strong> : Augmente la variété des résultats initiaux.</li>
                <li><strong>--weird (0-3000)</strong> : Ajoute une touche d'étrangeté et d'originalité.</li>
              </ul>
            `, 
            resources: [] 
          },
          { 
            id: 'l4', 
            title: 'Atelier: Créer une banque d\'images marque', 
            duration: '45:00', 
            isCompleted: false, 
            isLocked: true, 
            content: `
              <h3>Objectif de l'atelier</h3>
              <p>Nous allons créer une série de 10 visuels cohérents pour une marque de cosmétiques bio.</p>
              <p>Étape 1 : Définir le "Style Tuner" pour figer l'esthétique.</p>
              <p>Étape 2 : Créer les prompts pour les produits, les modèles et les ambiances.</p>
            `, 
            resources: [{ name: 'Guide Midjourney v6.pdf', url: '#', type: 'PDF' }] 
          }
        ]
      },
      {
        id: 'm3',
        title: 'Rédaction Long Format avec Claude',
        lessons: [
          {
             id: 'l5',
             title: 'Structurer un article de blog de 2000 mots',
             duration: '30:00',
             isCompleted: false,
             isLocked: true,
             content: '<p>Utilisation de la fenêtre de contexte large de Claude pour maintenir la cohérence sur de longs textes.</p>',
             resources: []
          }
        ]
      }
    ]
  },
  {
    id: 'c3',
    title: 'Automatisation Marketing avec l\'IA',
    description: 'Créez des workflows automatisés (Zapier + OpenAI) pour traiter vos leads et emails.',
    thumbnail: 'https://picsum.photos/800/450?grayscale&blur=1',
    level: CourseLevel.ADVANCED,
    type: CourseType.PAID,
    price: 7500,
    duration: '4h 15min',
    tags: ['Automation', 'Zapier', 'CRM'],
    instructor: 'Marc Ouedraogo',
    modules: [
        {
            id: 'm4',
            title: 'Fondamentaux de Zapier',
            lessons: [
                {
                    id: 'l6',
                    title: 'Comprendre les Triggers et Actions',
                    duration: '15:00',
                    isCompleted: false,
                    isLocked: true,
                    content: '<h3>La logique If This Then That</h3><p>Zapier connecte vos applications entre elles. Un "Zap" commence toujours par un déclencheur (Trigger).</p>',
                    resources: []
                },
                {
                    id: 'l7',
                    title: 'Connecter OpenAI à Zapier',
                    duration: '25:00',
                    isCompleted: false,
                    isLocked: true,
                    content: '<p>Tutoriel vidéo sur la configuration de la clé API OpenAI dans Zapier et création du premier workflow de génération de texte.</p>',
                    resources: [{ name: 'Zapier_Template_GenAI.json', url: '#', type: 'TEMPLATE'}]
                }
            ]
        },
        {
            id: 'm5',
            title: 'Cas Pratiques Marketing',
            lessons: [
                {
                    id: 'l8',
                    title: 'Qualification automatique de leads',
                    duration: '40:00',
                    isCompleted: false,
                    isLocked: true,
                    content: '<p>Comment analyser une réponse de formulaire Typeform avec GPT-4 pour attribuer un score (Hot/Cold) et l\'envoyer dans HubSpot.</p>',
                    resources: []
                }
            ]
        }
    ]
  }
];

export const AI_TOOLS: AITool[] = [
  { id: 't1', name: 'ChatGPT Plus', category: 'Content', description: 'Le couteau suisse pour la rédaction, le brainstorming et l\'analyse de texte.', priceModel: '20$/mois', rating: 5, tags: ['Texte', 'Code'] },
  { id: 't2', name: 'Midjourney', category: 'Design', description: 'Génération d\'images artistiques et photoréalistes de très haute qualité.', priceModel: '10$/mois', rating: 4.8, tags: ['Image', 'Discord'] },
  { id: 't3', name: 'Jasper', category: 'Content', description: 'Assistant rédactionnel spécialisé pour le marketing et le respect de la voix de marque.', priceModel: '39$/mois', rating: 4.5, tags: ['Copywriting', 'SEO'] },
  { id: 't4', name: 'Perplexity', category: 'Analytics', description: 'Moteur de réponse IA connecté au web en temps réel pour la veille et la recherche.', priceModel: 'Gratuit / 20$', rating: 4.7, tags: ['Recherche', 'Sources'] },
  { id: 't5', name: 'Surfer SEO', category: 'SEO', description: 'Optimisation de contenu assistée par IA pour se classer sur Google.', priceModel: '89$/mois', rating: 4.6, tags: ['SEO', 'Rédaction'] },
  { id: 't6', name: 'Zapier', category: 'Automation', description: 'Connectez vos apps et utilisez l\'IA dans vos workflows sans coder.', priceModel: 'Freemium', rating: 4.9, tags: ['Workflow', 'Productivité'] },
];

export const CATEGORY_ICONS: Record<string, any> = {
  'Content': PenTool,
  'SEO': BarChart3,
  'Design': Image,
  'Analytics': Calculator,
  'Automation': BookOpen,
  'Video': Video,
};

export const WEEKLY_ACTIVITY_DATA = [
  { name: 'Lun', heures: 1.2 },
  { name: 'Mar', heures: 0.5 },
  { name: 'Mer', heures: 2.0 },
  { name: 'Jeu', heures: 1.5 },
  { name: 'Ven', heures: 0.8 },
  { name: 'Sam', heures: 0 },
  { name: 'Dim', heures: 0 },
];
