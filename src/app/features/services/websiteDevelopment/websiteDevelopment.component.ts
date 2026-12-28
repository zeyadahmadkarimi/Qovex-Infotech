import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface ServiceTrack {
  num: string;
  title: string;
  scope: string;
}

interface ProcessPhase {
  step: string;
  title: string;
  detail: string;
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
  styleUrls: ['./websiteDevelopment.component.scss'],
})
export class WebsiteDevelopmentComponent {
  readonly tracks: ServiceTrack[] = [
    {
      num: '01',
      title: 'Corporate Websites',
      scope: 'Multi-page architecture, SEO metadata, responsive UI, and lead capture.',
    },
    {
      num: '02',
      title: 'Web Applications & Portals',
      scope: 'Role-based logins, dashboards, workflows, and exportable reports.',
    },
    {
      num: '03',
      title: 'API & System Integrations',
      scope: 'ASP.NET Core Web APIs for billing, SMS, payment gateways, and ERP/CRM.',
    },
  ];

  readonly stack = [
    { group: 'Frontend', items: 'Angular · TypeScript · SCSS' },
    { group: 'Backend', items: 'ASP.NET Core Web API · C#' },
    { group: 'Databases', items: 'SQL Server · PostgreSQL · MongoDB' },
    { group: 'Ownership', items: 'Client-owned domain & repo' },
  ];

  readonly phases: ProcessPhase[] = [
    {
      step: '01',
      title: 'Scope & Setup',
      detail: 'Pages, roles, integrations, and hosting locked in writing.',
    },
    {
      step: '02',
      title: 'Weekly Staging',
      detail: 'Clickable preview links and direct engineer updates.',
    },
    {
      step: '03',
      title: 'Launch & Support',
      detail: 'QA, backups, and post-launch fixes or tweaks.',
    },
  ];

  // Unchanged 8-question FAQ
  readonly faqs: FaqItem[] = [
    {
      question: 'Who owns the domain, hosting, and source code?',
      answer:
        'You do. Domains, cloud hosting, SSL certificates, and third-party API accounts stay under your direct billing and ownership, and the complete source repository is handed over on completion.',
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

  readonly openFaqIndex = signal<number | null>(0);
  readonly inquiryForm: FormGroup;
  readonly submitted = signal(false);
  readonly statusMessage = signal('');

  constructor(private readonly fb: FormBuilder) {
    this.inquiryForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      workEmail: ['', [Validators.required, Validators.email]],
      company: ['', Validators.required],
      scopeType: ['Corporate Website', Validators.required],
      notes: [''],
    });
  }

  toggleFaq(index: number): void {
    this.openFaqIndex.set(this.openFaqIndex() === index ? null : index);
  }

  submitInquiry(): void {
    this.submitted.set(true);
    if (this.inquiryForm.invalid) return;

    console.info('Website Development inquiry:', this.inquiryForm.getRawValue());
    this.statusMessage.set('Request captured. Connect submitInquiry() to your API endpoint.');
    this.inquiryForm.reset({ scopeType: 'Corporate Website' });
    this.submitted.set(false);
  }
}
