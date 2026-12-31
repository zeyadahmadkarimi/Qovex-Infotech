import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  QueryList,
  ViewChild,
  ViewChildren,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface BreadcrumbItem {
  label: string;
  route?: string;
}

interface HeroConfig {
  breadcrumbs: BreadcrumbItem[];
  titleLead: string;
  titleAccent: string;
  subtext: string;
}

interface ServiceTrack {
  num: string;
  icon: string;
  title: string;
  scope: string;
}

interface ProcessPhase {
  step: string;
  icon: string;
  title: string;
  detail: string;
}

interface StackGuide {
  icon: string;
  title: string;
  description: string;
  points: string[];
}

interface ComparisonApproach {
  badge: string;
  icon: string;
  headline: string;
  description: string;
  points: string[];
  metric: string;
}

interface ComparisonTabItem {
  label: string;
  template: ComparisonApproach;
  qovex: ComparisonApproach;
}

interface IndustryItem {
  title: string;
  summary: string;
  accent: 'surface' | 'emerald' | 'slate';
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-website-development',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './websiteDevelopment.component.html',
  styleUrl: './websiteDevelopment.component.scss',
})
export class WebsiteDevelopmentComponent implements AfterViewInit, OnDestroy {
  @ViewChildren('cmpTabBtn')
  private comparisonTabButtons?: QueryList<ElementRef<HTMLButtonElement>>;

  @ViewChild('industriesTrack')
  private industriesTrack?: ElementRef<HTMLDivElement>;

  @ViewChild('techTrack')
  private techTrack?: ElementRef<HTMLDivElement>;

  readonly heroConfig: HeroConfig = {
    breadcrumbs: [
      { label: 'Home', route: '/' },
      { label: 'Services', route: '/services' },
      { label: 'Website Development' },
    ],
    titleLead: 'Website',
    titleAccent: 'Development',
    subtext:
      'We develop professional websites and web applications that improve your online presence and support your business goals. Our team creates responsive, secure, and scalable solutions tailored to your requirements. From streamlining business operations to delivering better user experiences, we build websites that make everyday business easier.',
  };

  readonly techStackParagraph =
    'Built to stay easy to live with. Clear boundaries between UI, APIs, and data, full code handover, and bills straight in your name.';

  readonly stackGuides: StackGuide[] = [
    {
      icon: 'bi-filetype-html',
      title: 'HTML',
      description:
        'Semantic HTML5 structure forms the foundation of every enterprise page we ship. Proper landmarks, accessible labels, clean heading hierarchy, and valid metadata help search engines index routes accurately. It also keeps screen readers, keyboard navigation, and cross-browser rendering predictable across corporate portals and public landing pages.',
      points: [
        'Semantic header, nav, main, section, and footer landmarks',
        'Accessible ARIA attributes and keyboard-friendly controls',
        'Canonical tags, OpenGraph metadata, and clean URL structure',
        'Strict form attributes for autofill and validation',
        'Zero layout-bloating markup or inline style hacks',
      ],
    },
    {
      icon: 'bi-filetype-css',
      title: 'CSS',
      description:
        'Scoped CSS and SCSS tokens keep typography, spacing, and hairline borders uniform across every screen. We avoid heavy visual gimmicks and instead rely on high-contrast ink, predictable grid tracks, and controlled motion. Responsive breakpoints are verified on real mobile viewports so tables, forms, and navigation never clip.',
      points: [
        'Design tokens for emerald accents, surfaces, and borders',
        'Fluid clamp() typography and consistent vertical rhythm',
        'Container and grid layouts with zero horizontal overflow',
        'Print-safe and high-contrast readability standards',
        'Scoped component styles to prevent cascade leaks',
      ],
    },
    {
      icon: 'bi-filetype-js',
      title: 'JS',
      description:
        'JavaScript handles progressive client behavior, async state transitions, and lightweight browser integrations without freezing the main thread. We keep scripts modular, defer non-critical work, and guard third-party embeds like analytics or payment widgets. Error boundaries and clean payloads ensure failed network calls degrade gracefully.',
      points: [
        'Non-blocking async requests and request cancellation',
        'Safe third-party widget loading and script isolation',
        'Debounced search and client-side pagination helpers',
        'Consistent date, currency, and locale formatting',
        'Defensive null checks and structured console logging',
      ],
    },
    {
      icon: 'bi-filetype-tsx',
      title: 'TS',
      description:
        'TypeScript enforces explicit contracts across UI state, API responses, forms, and route parameters before code ever reaches production. Strict compiler checks catch mismatched DTOs, missing fields, and refactor regressions early during development. That makes multi-engineer collaboration and long-term maintenance far safer.',
      points: [
        'Strict interfaces and DTOs aligned with backend APIs',
        'Compile-time error checks on refactors and upgrades',
        'Typed reactive forms and reusable utility helpers',
        'Clear separation between view models and transport types',
        'Predictable onboarding for future engineers',
      ],
    },
    {
      icon: 'bi-bootstrap',
      title: 'Bootstrap',
      description:
        'Bootstrap supplies battle-tested responsive grid utilities, modal/form conventions, and predictable spacing helpers where rapid enterprise alignment matters. We pair it selectively with custom tokens so layouts stay crisp rather than looking like generic templates. Team members can also maintain tables and modals quickly.',
      points: [
        'Responsive 12-column row and col layout primitives',
        'Consistent spacing, display, and alignment utilities',
        'Accessible form-control and table baseline patterns',
        'Selective imports to keep bundle size controlled',
        'Easy handoff for internal IT and product teams',
      ],
    },
    {
      icon: 'bi-wind',
      title: 'Tailwind',
      description:
        'Tailwind CSS accelerates fine-grained layout adjustments, gap control, and responsive visibility rules directly inside templates. Combined with SCSS variables, it cuts down repetitive stylesheet boilerplate while keeping visual spacing measurable. Purge/tree-shaking ensures only used utilities ship to production.',
      points: [
        'Fast responsive breakpoint modifiers across viewports',
        'Exact gap, padding, and max-width composition',
        'Reduced custom CSS duplication in feature views',
        'Production tree-shaking for lean stylesheets',
        'Coexists cleanly with scoped SCSS component rules',
      ],
    },
    {
      icon: 'bi-layers-half',
      title: 'Angular',
      description:
        'Angular powers structured single-page apps, portals, and installable PWAs with standalone components, signals, guards, and interceptors. Route-level lazy loading keeps initial bundle weight low while reactive forms handle complex multi-step business inputs. Interceptors centralize auth tokens, error handling, and API headers.',
      points: [
        'Standalone components and signal-driven reactive state',
        'Lazy-loaded feature routes for faster first paint',
        'Auth guards, role checks, and HTTP interceptors',
        'Reactive forms with field and cross-field validation',
        'Clean service-worker and PWA readiness when needed',
      ],
    },
    {
      icon: 'bi-atom',
      title: 'React',
      description:
        'React supports component-driven storefronts, interactive dashboards, and micro-frontends with predictable state hooks and concurrent rendering. We pair it with TypeScript, code splitting, and strict data-fetching boundaries so client apps stay responsive.',
      points: [
        'Reusable hooks, context boundaries, and memoized views',
        'Route and component lazy loading for lean bundles',
        'Accessible forms, modals, and keyboard navigation',
        'Predictable server-state caching and error states',
        'Clean handoff to REST or GraphQL backends',
      ],
    },
    {
      icon: 'bi-braces',
      title: 'Vue',
      description:
        'Vue offers a clear single-file component model and Composition API reactivity for fast portals, admin consoles, and embedded widgets. Scoped styles and typed props keep team onboarding straightforward across medium and large codebases.',
      points: [
        'Composition API with typed props and emits',
        'Single-file templates with scoped styling',
        'Lazy routes and modular store boundaries',
        'Predictable form validation and table states',
        'Smooth integration with existing APIs',
      ],
    },
    {
      icon: 'bi-hdd-network',
      title: 'ASP.NET Core Web API',
      description:
        'ASP.NET Core Web API delivers high-throughput, strongly typed C# backends built for authentication, billing, and operational workflows. Dependency injection, DTO validation, and centralized exception middleware keep controllers thin and auditable. Stateless JWT or cookie sessions scale smoothly behind reverse proxies.',
      points: [
        'Typed C# controllers/endpoints with OpenAPI contracts',
        'Role-based authorization (RBAC) and policy checks',
        'Centralized validation, rate limiting, and error middleware',
        'Async I/O and connection pooling for peak loads',
        'Structured audit logs for sensitive record edits',
      ],
    },
    {
      icon: 'bi-server',
      title: 'Node.js',
      description:
        'Node.js powers non-blocking API gateways, real-time webhook handlers, BFF layers, and build/automation tooling with a single JavaScript/TypeScript runtime. Structured middleware, schema validation, and graceful shutdowns keep services steady under bursty traffic.',
      points: [
        'Async I/O for webhooks, queues, and BFF endpoints',
        'Request validation, rate limits, and auth middleware',
        'Structured logging and health-check probes',
        'Shared TypeScript types across client and server',
        'Container-ready builds with zero-downtime restarts',
      ],
    },
    {
      icon: 'bi-terminal',
      title: 'Python (FastAPI/Django)',
      description:
        'Python with FastAPI or Django fits data-heavy backends, admin workflows, automation pipelines, and AI/reporting services. FastAPI brings typed OpenAPI schemas and async speed, while Django provides batteries-included auth, ORM migrations, and ops tooling.',
      points: [
        'FastAPI typed endpoints or Django admin/ORM workflows',
        'Schema validation and versioned migration scripts',
        'Background workers for exports, emails, and sync jobs',
        'Role-based permissions and audit trails',
        'Clean integration with SQL and analytics stores',
      ],
    },
    {
      icon: 'bi-cup-hot',
      title: 'Java (Spring Boot)',
      description:
        'Java and Spring Boot serve enterprise transaction cores, multi-service APIs, and regulated banking or ERP integrations. Dependency injection, strict security filters, and connection pooling handle long-lived workloads reliably.',
      points: [
        'Layered controllers, services, and repository contracts',
        'Spring Security filters, JWT/OAuth, and RBAC',
        'Transactional integrity and pooled DB access',
        'Actuator metrics, health checks, and tracing',
        'Predictable LTS runtime support for enterprise ops',
      ],
    },
    {
      icon: 'bi-lightning',
      title: 'Go',
      description:
        'Go compiles to fast, self-contained binaries suited for high-concurrency microservices, ingestion workers, proxies, and CLI tools. Goroutines, explicit error handling, and low memory overhead keep infrastructure costs tight.',
      points: [
        'Lightweight concurrency with goroutines and contexts',
        'Fast cold starts and minimal container footprints',
        'Explicit error handling and structured telemetry',
        'Reliable gRPC/REST and webhook processing',
        'Simple CI/CD artifact builds and rollbacks',
      ],
    },
    {
      icon: 'bi-database',
      title: 'PostgreSQL',
      description:
        'PostgreSQL serves as a dependable relational engine for transactional web apps, SaaS portals, and reporting workloads. ACID guarantees protect orders, ledgers, and user permissions even under concurrent writes. B-tree, composite, and JSONB indexing keep queries fast as datasets grow.',
      points: [
        'ACID transactions for financial and workflow integrity',
        'Composite indexes and query-plan tuning for large tables',
        'Foreign keys, constraints, and migration versioning',
        'Server-side pagination and filtered aggregations',
        'Automated backups and point-in-time recovery support',
      ],
    },
    {
      icon: 'bi-database-check',
      title: 'MySQL',
      description:
        'MySQL remains a proven relational store for web applications, commerce catalogs, and read-heavy reporting with InnoDB transactions. Proper indexing, read replicas, and parameterized queries keep latency predictable.',
      points: [
        'InnoDB transactions, foreign keys, and constraints',
        'Covering indexes and slow-query tuning',
        'Read-replica scaling and backup routines',
        'Parameterized queries against SQL injection',
        'Broad hosting and managed-DB compatibility',
      ],
    },
    {
      icon: 'bi-braces-asterisk',
      title: 'MongoDB',
      description:
        'MongoDB fits flexible document workloads, event logs, CMS payloads, and evolving catalogs where schema-less or semi-structured records are common. Compound indexes and aggregation pipelines keep reads fast alongside validation rules.',
      points: [
        'Schema validation rules for document consistency',
        'Compound indexes and aggregation pipelines',
        'Scoped projection and cursor pagination',
        'Replica sets and automated snapshot backups',
        'Clean separation from financial ledger tables',
      ],
    },
    {
      icon: 'bi-server',
      title: 'SQL Server',
      description:
        'SQL Server fits enterprise environments that rely on strict relational schemas, stored procedures, Windows/IIS ecosystems, and ERP reporting. Parameterized queries and least-privilege logins protect tables from injection and unauthorized reads. Proper indexing and execution-plan reviews keep peak billing responsive.',
      points: [
        'Parameterized commands preventing SQL injection',
        'Normalized tables, views, and indexed reporting queries',
        'Granular database roles and least-privilege access',
        'Transaction logs and scheduled backup maintenance',
        'Smooth integration with legacy .NET and ERP tools',
      ],
    },
    {
      icon: 'bi-git',
      title: 'Git',
      description:
        'Git keeps source history, feature branches, code reviews, and release tags traceable from day one. Protected branches and clean commit history make full repository handover straightforward.',
      points: [
        'Trunk/feature branching with pull-request reviews',
        'Semantic release tags and changelog traceability',
        'Secret scanning and .gitignore hygiene',
        'Reproducible rollbacks and bisect debugging',
        'Full ownership handover with zero lock-in',
      ],
    },
    {
      icon: 'bi-box-seam',
      title: 'Docker',
      description:
        'Docker packages apps, runtimes, and dependencies into repeatable containers so local, staging, and production environments behave the same way. Multi-stage builds keep production images slim.',
      points: [
        'Multi-stage Dockerfiles for smaller images',
        'Non-root runtime users and pinned base tags',
        'Local compose stacks matching staging services',
        'Deterministic builds across developer machines',
        'Clean registry push in CI pipelines',
      ],
    },
    {
      icon: 'bi-diagram-2',
      title: 'Kubernetes',
      description:
        'Kubernetes orchestrates multi-container workloads with rolling updates, self-healing pods, horizontal scaling, and namespace isolation when traffic demands cluster-level resilience.',
      points: [
        'Zero-downtime rolling deployments and rollbacks',
        'Liveness/readiness probes and resource limits',
        'Secret/ConfigMap isolation and RBAC policies',
        'Ingress routing and autoscaling rules',
        'Centralized cluster logs and metrics',
      ],
    },
    {
      icon: 'bi-cloud',
      title: 'AWS',
      description:
        'AWS provides managed compute, object storage, relational databases, CDN edge delivery, and IAM boundaries billed directly under the client account.',
      points: [
        'IAM least-privilege roles and VPC isolation',
        'Managed DB, object storage, and CDN distribution',
        'Automated snapshots, alarms, and cost budgets',
        'TLS certificates and WAF/edge protections',
        'Direct client billing and account ownership',
      ],
    },
    {
      icon: 'bi-cloud-check',
      title: 'Azure',
      description:
        'Azure aligns naturally with .NET, SQL Server, Entra ID SSO, and enterprise hybrid networks with centralized governance and compliance controls.',
      points: [
        'App Service / container hosting and Key Vault secrets',
        'Entra ID authentication and enterprise RBAC',
        'Managed SQL/PostgreSQL with backup policies',
        'Application Insights telemetry and alerts',
        'Direct client subscription billing',
      ],
    },
    {
      icon: 'bi-triangle',
      title: 'Vercel',
      description:
        'Vercel streamlines frontend previews, edge caching, and Git-triggered deployments for marketing sites and web apps with instant rollback links for stakeholder review.',
      points: [
        'Per-PR/branch preview URLs for client sign-off',
        'Edge CDN caching, compression, and custom domains',
        'Environment-scoped build variables and rollbacks',
        'Fast Git integration for continuous shipping',
        'Direct client team and billing control',
      ],
    },
  ];

  readonly comparisonTabs: ComparisonTabItem[] = [
    {
      label: 'Runtime & Speed',
      template: {
        badge: 'TEMPLATE APPROACH',
        icon: 'bi-window-stack',
        headline: 'Shared runtime, faster start',
        description:
          'Commercial themes pack hundreds of pre-bundled features, heavy scripts, and bloated stylesheets that load indiscriminately on every visit, impacting mobile Core Web Vitals.',
        points: [
          'Unused bundle weight and redundant third-party plugins',
          'Delayed first-paint times and layout shifts on constrained mobile networks',
          'Limited optimization vectors without deep core framework surgery',
        ],
        metric: 'Performance: Unpredictable',
      },
      qovex: {
        badge: 'QOVEX ENGINEERED STANDARD',
        icon: 'bi-cpu',
        headline: 'Angular + .NET Core, lean scale',
        description:
          'Modular standalone components and stateless REST APIs load only required code on demand, keeping navigation fast and predictable.',
        points: [
          'Route-level lazy loading and tree-shaken payloads',
          'Lean mobile paint times tuned to Core Web Vitals',
          'Full control over caching, headers, and API responses',
        ],
        metric: 'Performance: Tuned for Core Web Vitals',
      },
    },
    {
      label: 'Release Stability',
      template: {
        badge: 'TEMPLATE APPROACH',
        icon: 'bi-puzzle',
        headline: 'Plugin sprawl, fragile updates',
        description:
          'Stacking independent plugins creates version mismatches where a routine update can break layouts, forms, or checkout flows without warning.',
        points: [
          'Silent CSS cascade collisions between theme and extension styles',
          'Dependency on external plugin authors who may delay or drop maintenance',
          'Unpredictable hotfixes required after routine platform updates',
        ],
        metric: 'Releases: Fragile auto-updates',
      },
      qovex: {
        badge: 'QOVEX ENGINEERED STANDARD',
        icon: 'bi-git',
        headline: 'Strict TypeScript, lower drift',
        description:
          'Shared interfaces and DTOs catch payload mismatches, missing fields, and refactor regressions at compile time—before code reaches production.',
        points: [
          'Typed reactive forms and API clients aligned with backend endpoints',
          'Clean, unified codebase with minimal external plugin dependencies',
          'Predictable version upgrades and safer multi-developer collaboration',
        ],
        metric: 'Releases: Contract-verified builds',
      },
    },
    {
      label: 'Boundary Security',
      template: {
        badge: 'TEMPLATE APPROACH',
        icon: 'bi-exclamation-triangle',
        headline: 'Public footprint, wider patch surface',
        description:
          'Widely distributed themes and known plugin vulnerabilities attract automated scanners, requiring continuous monitoring and reactive patching.',
        points: [
          'Outdated third-party extensions left exposed across production sites',
          'Inconsistent input validation on public forms and endpoints',
          'Limited native isolation between public views and admin panels',
        ],
        metric: 'Security: Reactive plugin patching',
      },
      qovex: {
        badge: 'QOVEX ENGINEERED STANDARD',
        icon: 'bi-shield-lock',
        headline: 'RBAC guards, parameterized queries',
        description:
          'Security is wired into every layer with explicit authentication boundaries, least-privilege role guards, and parameterized database commands.',
        points: [
          'Route and API endpoint guards enforcing strict role permissions',
          'Parameterized SQL queries designed to prevent injection vectors',
          'Encrypted sessions, HTTPS enforcement, and structured audit logs',
        ],
        metric: 'Security: Layered auth & audit logs',
      },
    },
    {
      label: 'Operational Fit',
      template: {
        badge: 'TEMPLATE APPROACH',
        icon: 'bi-sliders',
        headline: 'Preset menus, rigid workflows',
        description:
          'Off-the-shelf themes force unique business approvals, billing steps, and staff roles into generic structures that rely on manual workarounds.',
        points: [
          'Clunky multi-step detours inside rigid admin dashboards',
          'Spreadsheet export/import bottlenecks between disconnected tools',
          'Limited flexibility for custom API webhooks or ERP workflows',
        ],
        metric: 'Operations: Workaround-heavy',
      },
      qovex: {
        badge: 'QOVEX ENGINEERED STANDARD',
        icon: 'bi-diagram-3',
        headline: 'Domain logic, exact fit',
        description:
          'Forms, dashboards, reporting modules, and third-party integrations are engineered directly around how your business actually operates.',
        points: [
          'Custom approval workflows, billing rules, and staff role matrices',
          'Native integration with payment gateways, WhatsApp, SMS, and CRMs',
          'Modular architecture ready for incremental feature expansion',
        ],
        metric: 'Operations: Tailored to workflows',
      },
    },
    {
      label: 'Asset Ownership',
      template: {
        badge: 'TEMPLATE APPROACH',
        icon: 'bi-arrow-repeat',
        headline: 'Recurring renewals, lock-in',
        description:
          'Annual theme and plugin subscriptions add ongoing licensing overhead, and outgrowing the template often triggers an expensive rebuild.',
        points: [
          'Recurring license renewals across multiple commercial extensions',
          'Tightly coupled UI and data layers that block clean migration',
          'Higher rewrite cost and SEO risk when scaling past template limits',
        ],
        metric: 'Ownership: Vendor-coupled renewals',
      },
      qovex: {
        badge: 'QOVEX ENGINEERED STANDARD',
        icon: 'bi-folder-check',
        headline: 'Full repo handover, client billing',
        description:
          'You receive the full Git repository, environment setup, and architecture documentation while domains, hosting, and API accounts stay under your direct billing.',
        points: [
          'Full source code history and deployment documentation on handover',
          'Domains, cloud hosting, SSL, and third-party APIs billed directly to you',
          'Clean handoff structure so any qualified engineering team can maintain it',
        ],
        metric: 'Ownership: Direct client control',
      },
    },
  ];

  readonly industries: IndustryItem[] = [
    {
      title: 'Healthcare & Pharmacies',
      summary:
        'Counter billing portals, batch-wise expiry alerts, and pharmacist/cashier access controls built for high-volume dispensaries.',
      accent: 'surface',
      image: 'assets/images/industries/healthcarePharmacies.jpg',
      imageAlt: 'Laboratory microscope and healthcare diagnostic workflow',
      objectPosition: '50% 42%',
    },
    {
      title: 'Retail & Commerce',
      summary:
        'Variant catalogs, mobile checkout flows, GST invoices, and multi-branch stock reconciliation without spreadsheet handoffs.',
      accent: 'emerald',
      image: 'assets/images/industries/retailCommerce.jpg',
      imageAlt: 'Retail shopping bags and commerce checkout items',
      objectPosition: '50% 65%',
    },
    {
      title: 'Education & Institutes',
      summary:
        'Admissions workflows, fee ledgers, notice boards, and student/faculty portals engineered for admission and result spikes.',
      accent: 'slate',
      image: 'assets/images/industries/eductaionInstitutes.png',
      imageAlt: 'Modern institute classroom with digital analytics display',
      objectPosition: '50% 35%',
    },
    {
      title: 'Client & Partner Hubs',
      summary:
        'Organization-scoped portals for milestone approvals, invoice downloads, support tickets, and automated status alerts.',
      accent: 'surface',
      image: 'assets/images/industries/clientPartner.jpg',
      imageAlt: 'Client and partner collaboration workspace',
      objectPosition: '50% 40%',
    },
    {
      title: 'Logistics & Supply Chain',
      summary:
        'Dispatch queues, warehouse stock views, carrier webhook tracking, and indexed shipment reports for daily operations.',
      accent: 'emerald',
      image: 'assets/images/industries/logisticsSupplyChain.jpg',
      imageAlt: 'Logistics warehouse and supply chain operations',
      objectPosition: '50% 45%',
    },
    {
      title: 'Real Estate & Property',
      summary:
        'Project listings, lead routing pipelines, site-visit scheduling, and buyer/tenant payment ledgers in one workspace.',
      accent: 'slate',
      image: 'assets/images/industries/realEstateProperty.jpg',
      imageAlt: 'Modern commercial and residential real estate architecture',
      objectPosition: '50% 40%',
    },
  ];

  readonly tracks: ServiceTrack[] = [
    { num: '01', icon: 'bi-building', title: 'Corporate Websites', scope: 'SEO-ready pages, responsive UI, and lead capture.' },
    { num: '02', icon: 'bi-window-stack', title: 'Web Apps & Portals', scope: 'Logins, RBAC dashboards, workflows, and exports.' },
    { num: '03', icon: 'bi-plug', title: 'API & Integrations', scope: 'ASP.NET Core APIs for billing, SMS, gateways, ERP/CRM.' },
  ];

  readonly phases: ProcessPhase[] = [
    { step: '01', icon: 'bi-journal-check', title: 'Scope & Setup', detail: 'Pages, roles, APIs, and hosting locked in writing.' },
    { step: '02', icon: 'bi-layers', title: 'Weekly Staging', detail: 'Clickable previews and direct engineer updates.' },
    { step: '03', icon: 'bi-rocket-takeoff', title: 'Launch & Support', detail: 'QA, backups, and post-launch fixes.' },
  ];

  readonly faqs: FaqItem[] = [
    {
      question: 'Who owns the domain, hosting, and source code?',
      answer:
        'You do. The domain, cloud hosting, SSL certificate, and third-party API accounts are registered and billed directly to you. Qovex charges separately for the agreed development scope and, if selected, the Retainer & Care service. The complete source repository is handed over on completion.',
    },
    {
      question: 'Why do you use Angular and ASP.NET Core instead of WordPress templates?',
      answer:
        'Templates work for basic brochure sites, but custom portals and growing business sites need strongly typed code, role-based security, faster load times, and clean database queries without fragile plugin chains.',
    },
    {
      question: 'How long does a typical website or web application take?',
      answer:
        'A focused corporate website usually takes 2 to 4 weeks, while custom portals with logins, dashboards, and API integrations generally take 5 to 10 weeks depending on scope and third-party approvals.',
    },
    {
      question: 'Can you integrate our existing billing, SMS, or payment gateway?',
      answer:
        'Yes. We regularly connect web platforms with Razorpay/Stripe, SMS and WhatsApp APIs, email relays, and existing SQL or ERP/CRM endpoints during the build rather than as an afterthought.',
    },
    {
      question: 'How do I track progress while the project is being built?',
      answer:
        'You talk directly to the developers building your product—no account-manager relays. Every week you receive a clickable staging link along with a brief note covering what is done, what is next, and any pending approvals.',
    },
    {
      question: 'Will my website be mobile-friendly and ready for Google Search?',
      answer:
        'Yes. Every page is tested across mobile, tablet, and desktop viewports, with lean bundles, lazy-loaded routes, proper heading hierarchy, meta tags, and clean URLs for search indexing.',
    },
    {
      question: 'What happens if requirements change mid-project?',
      answer:
        'Any scope addition or timeline shift is shared and approved in writing before work starts, so you always have a clear view of effort and cost before agreeing.',
    },
    {
      question: 'Do you provide support and maintenance after launch?',
      answer:
        'Yes. We stay available after handover for bug fixes, browser and package updates, security patches, small workflow tweaks, and new reports as your operations grow.',
    },
  ];

  readonly activeComparisonIndex = signal(0);
  readonly industriesProgress = signal(34);
  readonly techStageProgress = signal(0);
  readonly openFaqIndex = signal<number | null>(0);
  readonly inquiryForm: FormGroup;
  readonly submitted = signal(false);
  readonly statusMessage = signal('');

  private techRafId: number | null = null;

  constructor(private readonly fb: FormBuilder) {
    this.inquiryForm = this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      phone: ['', [Validators.required, Validators.pattern(/^[+]?[0-9\s()-]{8,18}$/)]],
      workEmail: ['', [Validators.required, Validators.email]],
      company: [''],
      scopeType: ['', Validators.required],
      budget: [''],
      timeline: [''],
      notes: ['', [Validators.required, Validators.minLength(10)]],
      consent: [false, Validators.requiredTrue],
    });
  }

  ngAfterViewInit(): void {
    this.updateTechStage();
  }

  ngOnDestroy(): void {
    if (this.techRafId !== null) {
      cancelAnimationFrame(this.techRafId);
      this.techRafId = null;
    }
  }

  @HostListener('window:scroll')
  @HostListener('window:resize')
  onWindowScrollOrResize(): void {
    if (this.techRafId !== null) return;
    this.techRafId = requestAnimationFrame(() => {
      this.techRafId = null;
      this.updateTechStage();
    });
  }

  private updateTechStage(): void {
    const track = this.techTrack?.nativeElement;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const scrollable = Math.max(1, track.offsetHeight - vh);
    const raw = (0 - rect.top) / scrollable;
    const clamped = Math.min(1, Math.max(0, raw));
    this.techStageProgress.set(Number(clamped.toFixed(4)));
  }

  getTechCardStyle(index: number): Record<string, string> {
    const total = this.stackGuides.length;
    const p = this.techStageProgress();
    const activeFloat = p * Math.max(1, total - 1);
    const rel = index - activeFloat;
    const dist = Math.abs(rel);
    const side = index % 2 === 0 ? -1 : 1;

    const opacity = dist > 2.2 ? 0 : Math.max(0, 1 - dist * 0.42);
    const scale = Math.max(0.84, 1 - dist * 0.065);
    const y = rel * 135;
    const x = side * (dist * 36);

    return {
      opacity: opacity.toFixed(3),
      transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
      zIndex: String(Math.round(50 - dist * 10)),
      pointerEvents: dist < 0.65 ? 'auto' : 'none',
    };
  }

  get activeComparisonTab(): ComparisonTabItem {
    return this.comparisonTabs[this.activeComparisonIndex()];
  }

  selectComparisonTab(index: number): void {
    this.activeComparisonIndex.set(index);
  }

  onComparisonTabKeydown(event: KeyboardEvent, currentIndex: number): void {
    const total = this.comparisonTabs.length;
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % total;
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + total) % total;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = total - 1;
    else return;

    event.preventDefault();
    this.selectComparisonTab(nextIndex);
    this.comparisonTabButtons?.get(nextIndex)?.nativeElement.focus();
  }

  scrollIndustries(direction: -1 | 1): void {
    const el = this.industriesTrack?.nativeElement;
    if (!el) return;
    el.scrollBy({ left: direction * Math.max(360, el.clientWidth * 0.65), behavior: 'smooth' });
  }

  onIndustriesScroll(): void {
    const el = this.industriesTrack?.nativeElement;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      this.industriesProgress.set(100);
      return;
    }
    const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
    this.industriesProgress.set(Math.round(25 + ratio * 75));
  }

  toggleFaq(index: number): void {
    this.openFaqIndex.set(this.openFaqIndex() === index ? null : index);
  }

  submitInquiry(): void {
    this.submitted.set(true);
    if (this.inquiryForm.invalid) {
      this.inquiryForm.markAllAsTouched();
      return;
    }

    console.info('Website Development inquiry:', this.inquiryForm.getRawValue());
    this.statusMessage.set(
      'Thank you. Your project inquiry has been captured. Connect submitInquiry() to your API endpoint to receive submissions.'
    );
    this.inquiryForm.reset({ scopeType: '', consent: false });
    this.submitted.set(false);
  }
}

export { WebsiteDevelopmentComponent as WebsiteDevelopment };
