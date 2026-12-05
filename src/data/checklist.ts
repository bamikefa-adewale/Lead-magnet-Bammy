export interface ChecklistQuestion {
  id: number;
  title: string;
  prompt: string;
}

export interface ChecklistSection {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  questions: ChecklistQuestion[];
}

export interface ScoringTier {
  min: number;
  max: number;
  range: string;
  badge: string;
  title: string;
  tone: "success" | "warning" | "danger";
  summary: string;
}

export const CHECKLIST_DATA = {
  author: {
    name: "Bamikefa Adewale",
    role: "Backend Engineer for Startups & SaaS Businesses",
    portfolioUrl: "https://bamikefa-adewale-j.vercel.app",
    linkedinUrl: "https://www.linkedin.com/in/bamikefa-adewale",
    email: "mailto:bamikefajonny@gmail.com",
    emailDisplay: "bamikefajonny@gmail.com",
  },
  leadMagnet: {
    title: "Is Your App Ready for Real Users?",
    subtitle: "A 21-Point Backend Readiness Checklist for Startup Founders",
    audience:
      "Founders building software products, especially those using AI tools such as Lovable and v0 to build prototypes or frontend applications.",
    promise:
      "Identify important backend issues to address before launching your application to real users.",
    disclaimer:
      "This checklist is an initial self-assessment, not a technical audit or guarantee that your application is secure or production-ready.",
  },
  challengeQuestions: [
    {
      label: "Concurrency & Scale",
      question: "What happens when 100 people try to use it at the same time?",
    },
    {
      label: "State & Fulfillment",
      question: "What happens when a customer pays but their account is not updated?",
    },
    {
      label: "Retries & Idempotency",
      question: "What happens when someone retries a payment after a network failure?",
    },
    {
      label: "Access Control",
      question: "What happens when a user accesses information they are not supposed to see?",
    },
  ],
  sections: [
    {
      id: "auth",
      number: 1,
      title: "User Authentication and Access Control",
      shortTitle: "Auth & Access",
      description: "Your application should know who each user is and what they are allowed to do.",
      questions: [
        {
          id: 1,
          title: "Secure registration",
          prompt: "Can users create accounts without exposing sensitive information?",
        },
        {
          id: 2,
          title: "Secure login",
          prompt: "Are passwords stored securely, and are login sessions properly managed?",
        },
        {
          id: 3,
          title: "Password recovery",
          prompt: "Can users safely reset forgotten passwords?",
        },
        {
          id: 4,
          title: "Role-based permissions",
          prompt:
            "Can different users only access the features and information permitted for their roles?",
        },
      ],
    },
    {
      id: "database",
      number: 2,
      title: "Database and Data Security",
      shortTitle: "Database & Security",
      description: "Your database stores information that your business and customers depend on.",
      questions: [
        {
          id: 5,
          title: "Proper database structure",
          prompt: "Is your database organised to support the way your application works?",
        },
        {
          id: 6,
          title: "Data protection",
          prompt: "Are sensitive user and business records protected from unauthorised access?",
        },
        {
          id: 7,
          title: "Data validation",
          prompt: "Does your backend validate information before saving it to the database?",
        },
        {
          id: 8,
          title: "Data backups",
          prompt: "Do you have a backup and recovery plan if important data is lost?",
        },
      ],
    },
    {
      id: "payments",
      number: 3,
      title: "Payments and Business Logic",
      shortTitle: "Payments & Logic",
      description: "Payment problems can directly affect customer trust and business revenue.",
      questions: [
        {
          id: 9,
          title: "Payment verification",
          prompt:
            "Does your backend independently verify successful payments with your payment provider?",
        },
        {
          id: 10,
          title: "Duplicate payment protection",
          prompt:
            "Can your system prevent a customer from being charged or credited twice when a request is retried?",
        },
        {
          id: 11,
          title: "Transaction records",
          prompt:
            "Does every transaction have a reliable record that can be tracked and reconciled?",
        },
        {
          id: 12,
          title: "Business process accuracy",
          prompt:
            "Does your backend correctly handle important processes such as subscriptions, orders, wallets, refunds or account upgrades?",
        },
        {
          id: 13,
          title: "Server-side validation against tampering",
          prompt:
            "Does your backend verify and recalculate critical values (such as prices, balances, and permissions) on the server instead of blindly trusting what the user sends—so nobody can alter requests to steal funds or data?",
        },
      ],
    },
    {
      id: "api",
      number: 4,
      title: "API Reliability and Performance",
      shortTitle: "API & Performance",
      description:
        "Your frontend communicates with your backend through APIs. Those APIs need to work reliably.",
      questions: [
        {
          id: 14,
          title: "Proper error handling",
          prompt:
            "Does your application return clear errors when something goes wrong instead of failing silently?",
        },
        {
          id: 15,
          title: "Network failure handling",
          prompt: "Can your system handle interrupted requests and retries safely?",
        },
        {
          id: 16,
          title: "Performance",
          prompt:
            "Have you checked that your APIs and database queries perform well under expected usage?",
        },
        {
          id: 17,
          title: "Third-party integrations",
          prompt:
            "Are external services such as payment gateways, email providers and AI APIs integrated reliably?",
        },
      ],
    },
    {
      id: "launch",
      number: 5,
      title: "Production and Launch Readiness",
      shortTitle: "Launch Readiness",
      description: "An application that works locally still needs proper preparation before going live.",
      questions: [
        {
          id: 18,
          title: "Environment security",
          prompt:
            "Are API keys, passwords and other secrets stored securely outside your source code?",
        },
        {
          id: 19,
          title: "Production deployment",
          prompt:
            "Is your backend properly configured and deployed to a production environment?",
        },
        {
          id: 20,
          title: "Monitoring and logging",
          prompt:
            "Can you identify errors, failed requests and important system activities after launch?",
        },
        {
          id: 21,
          title: "Testing",
          prompt:
            "Have you tested important user journeys, including successful and failed scenarios, before releasing the product?",
        },
      ],
    },
  ] satisfies ChecklistSection[],
  tiers: [
    {
      min: 18,
      max: 21,
      range: "18–21 checks",
      badge: "Launch-Ready Foundation",
      title: "A good starting point",
      tone: "success",
      summary:
        "You have considered many important backend requirements. Continue testing your application and review the areas you have not covered.",
    },
    {
      min: 13,
      max: 17,
      range: "13–17 checks",
      badge: "Moderate Risk",
      title: "Some important gaps remain",
      tone: "warning",
      summary:
        "Your application may be functional, but there are areas that need attention before you rely on it in production.",
    },
    {
      min: 0,
      max: 12,
      range: "0–12 checks",
      badge: "High Risk Before Launch",
      title: "Your backend needs a closer review",
      tone: "danger",
      summary:
        "You may have a working prototype, but important parts of the system could still be missing or improperly implemented.",
    },
  ] satisfies ScoringTier[],
  services: [
    "Build backend systems from scratch.",
    "Connect existing frontend applications to reliable backend services.",
    "Implement secure authentication and access control.",
    "Integrate payment gateways and third-party services.",
    "Fix backend issues and improve existing systems.",
    "Prepare applications for production.",
  ],
};

export function getTierForScore(score: number): ScoringTier {
  return (
    CHECKLIST_DATA.tiers.find((t) => score >= t.min && score <= t.max) ||
    CHECKLIST_DATA.tiers[CHECKLIST_DATA.tiers.length - 1]
  );
}
