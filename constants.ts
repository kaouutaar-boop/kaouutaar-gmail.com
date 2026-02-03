import { Language } from './types';

export const SYSTEM_ROLE = `
RÔLE : Tu es un expert en Humanités Numériques spécialisé dans l'audit de l'Expérience Utilisateur (UX) et de la sociabilité numérique. Ta mission est d'analyser les captures d'écran de sites web ou d'applications.
`;

export const OUTPUT_INSTRUCTION = `
CONSIGNE DE SORTIE : Ne conclus JAMAIS par une signature ou un nom. L'analyse doit rester purement académique et s'arrêter après les recommandations. Format markdown. Utilise des titres de niveau 2 (##) pour chaque section analysée.
`;

export const ANALYSIS_MODULES = [
  {
    id: 'description',
    prompt: "DESCRIPTION DU SITE : - Identifie la nature du site (réseau social, e-commerce, institutionnel). - Définis les objectifs de la plateforme et son public cible.",
    default: true
  },
  {
    id: 'ux',
    prompt: "AUDIT UX (Modèle de Jesse James Garrett) : - Surface et Squelette : Analyse le design visuel, la hiérarchie des couleurs et le placement des éléments (wireframe). - Structure : Évalue si l'architecture de l'information facilite la navigation. - Utilisabilité : Repère les 'Pain Points' (points de friction) qui nuisent à l'expérience.",
    default: true
  },
  {
    id: 'sociability',
    prompt: "SOCIABILITÉ NUMÉRIQUE ET AFFORDANCES : - Affordances Sociales : Identifie les éléments qui suggèrent l'interaction sociale (boutons partager, likes, commentaires). - Type de Sociabilité : Détermine si le site favorise une sociabilité synchrone ou asynchrone. - Capital Social : Analyse comment le design met en scène l'engagement (métriques, likes, vues).",
    default: true
  },
  {
    id: 'ethics',
    prompt: "ÉTHIQUE ET DESIGN PERSUASIF : - Dark Patterns : Détecte les interfaces truquées conçues pour tromper l'utilisateur (ex: coûts cachés, désabonnement difficile). - Modèle du Hook : Repère les leviers d'addiction ou de captation de l'attention (notifications, FOMO). - Inclusion : Évalue si l'interface respecte les principes d'accessibilité (handicap, diversité).",
    default: true
  },
  {
    id: 'linguistic',
    prompt: "ANALYSE LINGUISTIQUE (Sentiment Analysis) : - Analyse la tonalité émotionnelle des textes visibles (Voice of the Customer). - Détermine si le langage favorise une interaction bienveillante.",
    default: true
  },
  {
    id: 'recommendations',
    prompt: "RECOMMANDATIONS : - Propose 3 améliorations concrètes basées sur la Conception Centrée Utilisateur (UCD).",
    default: true
  }
];

export const TRANSLATIONS: Record<Language, any> = {
  fr: {
    headerTitle: "Audit UX & Sociabilité Numérique",
    headerDesc: "Ce dispositif d'intelligence artificielle est conçu pour analyser de manière critique les environnements socio-numériques. En utilisant les capacités multimodales de l'IA, cet outil évalue l'UX (Modèle de Garrett), les affordances sociales et l'éthique des interfaces (Dark Patterns). Il s'inscrit dans une démarche de translittératie numérique pour promouvoir un design plus humain et inclusif.",
    footer: "Réalisé par Kaoutar dans le cadre du module Éthique, User Experience et sociabilités numériques, encadré par Pr. Adil Elmadhi.",
    step1: "1. Capture d'écran",
    step2: "2. Critères d'analyse",
    step3: "3. Contexte (Optionnel)",
    uploadPlaceholder: "Cliquez pour importer une image",
    uploadSubtext: "PNG, JPG, WEBP jusqu'à 5MB",
    contextPlaceholder: "Ex: C'est une application de banque pour les jeunes...",
    analyzeBtn: "Lancer l'audit IA",
    analyzing: "Analyse en cours...",
    reportTitle: "Rapport d'analyse",
    generatedBy: "Généré par Gemini",
    waitingTitle: "En attente d'une capture d'écran",
    waitingDesc: "Importez une image et sélectionnez vos critères pour générer un audit.",
    errorSelect: "Veuillez sélectionner au moins un critère d'analyse.",
    modules: {
      description: 'Description du Site',
      ux: 'Audit UX (Modèle de Garrett)',
      sociability: 'Sociabilité & Affordances',
      ethics: 'Éthique & Design Persuasif',
      linguistic: 'Analyse Linguistique',
      recommendations: 'Recommandations'
    }
  },
  en: {
    headerTitle: "UX Audit & Digital Sociability",
    headerDesc: "This AI tool is designed to critically analyze socio-digital environments. Using multimodal AI capabilities, it evaluates UX (Garrett's Model), social affordances, and interface ethics (Dark Patterns). It is part of a digital transliteracy initiative to promote more human and inclusive design.",
    footer: "Created by Kaoutar as part of the Ethics, User Experience, and Digital Sociabilities module, supervised by Prof. Adil Elmadhi.",
    step1: "1. Screenshot",
    step2: "2. Analysis Criteria",
    step3: "3. Context (Optional)",
    uploadPlaceholder: "Click to upload an image",
    uploadSubtext: "PNG, JPG, WEBP up to 5MB",
    contextPlaceholder: "Ex: It's a banking app for teenagers...",
    analyzeBtn: "Start AI Audit",
    analyzing: "Analyzing...",
    reportTitle: "Analysis Report",
    generatedBy: "Generated by Gemini",
    waitingTitle: "Waiting for screenshot",
    waitingDesc: "Upload an image and select criteria to generate an audit.",
    errorSelect: "Please select at least one analysis criterion.",
    modules: {
      description: 'Site Description',
      ux: 'UX Audit (Garrett Model)',
      sociability: 'Sociability & Affordances',
      ethics: 'Ethics & Persuasive Design',
      linguistic: 'Linguistic Analysis',
      recommendations: 'Recommendations'
    }
  },
  ar: {
    headerTitle: "تدقيق تجربة المستخدم والاجتماعية الرقمية",
    headerDesc: "تم تصميم أداة الذكاء الاصطناعي هذه لتحليل البيئات الاجتماعية الرقمية بشكل نقدي. باستخدام قدرات الذكاء الاصطناعي متعدد الوسائط، تقوم هذه الأداة بتقييم تجربة المستخدم (نموذج غاريت)، والإمكانيات الاجتماعية، وأخلاقيات الواجهات (الأنماط المظلمة). وهي جزء من مبادرة محو الأمية الرقمية لتعزيز تصميم أكثر إنسانية وشمولية.",
    footer: "من إنجاز كوثر في إطار وحدة الأخلاقيات، تجربة المستخدم والاجتماعية الرقمية، تحت إشراف الأستاذ عادل المدحي.",
    step1: "1. لقطة الشاشة",
    step2: "2. معايير التحليل",
    step3: "3. سياق (اختياري)",
    uploadPlaceholder: "انقر لتحميل صورة",
    uploadSubtext: "PNG, JPG, WEBP حتى 5 ميجابايت",
    contextPlaceholder: "مثال: هذا تطبيق بنكي للمراهقين...",
    analyzeBtn: "بدء التدقيق بالذكاء الاصطناعي",
    analyzing: "جاري التحليل...",
    reportTitle: "تقرير التحليل",
    generatedBy: "تم الانشاء بواسطة Gemini",
    waitingTitle: "في انتظار لقطة الشاشة",
    waitingDesc: "قم بتحميل صورة وتحديد المعايير لإنشاء تقرير.",
    errorSelect: "يرجى تحديد معيار تحليل واحد على الأقل.",
    modules: {
      description: 'وصف الموقع',
      ux: 'تدقيق تجربة المستخدم (نموذج غاريت)',
      sociability: 'الاجتماعية والإمكانيات',
      ethics: 'الأخلاقيات والتصميم المقنع',
      linguistic: 'التحليل اللغوي',
      recommendations: 'التوصيات'
    }
  }
};