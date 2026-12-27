import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  QueryList,
  ViewChildren
} from '@angular/core';
import { CommonModule } from '@angular/common';

interface ReasonItem {
  title: string;
  description: string;
  highlights: readonly string[];
  icon: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

@Component({
  selector: 'app-why-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why-us.component.html',
  styleUrl: './why-us.component.css'
})
export class WhyUsComponent implements AfterViewInit, OnDestroy {
  @ViewChildren('splitRow') private splitRows?: QueryList<ElementRef<HTMLElement>>;

  private observer?: IntersectionObserver;
  headerVisible = false;

  readonly reasons: readonly ReasonItem[] = [
    {
      title: 'Practical Solutions',
      description:
        'A lot of software looks impressive during a sales demo and then sits half-unused because it does not match how people actually work. We take the opposite route. Before writing a single line of code, we ask about the messy day-to-day parts—where orders get delayed, which Excel sheets keep getting copied around, and what slows your staff down at the counter. Then we build screens and APIs around those exact steps so your team gets work done faster without needing a thick training manual.',
      highlights: [
        'We map your actual daily workflow before designing screens',
        'Connects cleanly with your existing billing, SMS, and payment setups',
        'Simple enough that new hires can start using it on day one',
        'Fewer clicks for repetitive counter tasks like invoicing and returns',
        'Built around your real edge cases instead of rigid textbook flows'
      ],
      icon: 'bi-code-slash',
      image: '/assets/images/why-us/practicalSolutions.jpg',
      imageAlt: 'Qovex Infotech engineers reviewing charts and solutions in office',
      objectPosition: 'center 22%'
    },
    {
      title: 'Scalable & Secure',
      description:
        'Your software should not panic just because business picked up over a weekend or you opened a second branch. We build with growth and safety baked in from the start—proper login flows, role-based access so staff only see what belongs to their job, parameterized SQL queries, and clean logs for sensitive edits. You get a setup that stays steady when traffic jumps and keeps customer and business records protected without needing a painful rewrite a year later.',
      highlights: [
        'Granular user permissions so sensitive data stays restricted',
        'Protected against common leaks with encrypted logins and clean queries',
        'Handles bigger catalogs, extra users, and new branches smoothly',
        'Automated session expiry and activity logs for every sensitive record change',
        'Stateless APIs ready to scale across stronger servers when daily traffic doubles'
      ],
      icon: 'bi-shield-check',
      image: '/assets/images/why-us/scalableSecure.jpg',
      imageAlt: 'Engineer configuring network switches and server rack infrastructure',
      objectPosition: 'center 20%'
    },
    {
      title: 'Experienced Team',
      description:
        'With Qovex Infotech, you are not stuck playing telephone through three account managers who have never touched the codebase. You talk directly to the engineers and designers building your product. We have shipped full-stack web apps, mobile tools, APIs, and internal business systems, so we know where projects usually get tangled and how to keep them simple. Honest pushback when an idea can be done better—that is part of what you get.',
      highlights: [
        'Direct chat with the developers actually writing your code',
        'Hands-on strength across Angular, TypeScript, ASP.NET Core, and SQL',
        'Practical advice when a feature can be built simpler or faster',
        'The same engineers stay with your project from day one through launch',
        'Real-world experience untangling messy databases and third-party APIs'
      ],
      icon: 'bi-people',
      image: '/assets/images/why-us/experiencedTeam.jpg',
      imageAlt: 'Experienced software and consulting team reviewing laptop together',
      objectPosition: 'center 15%'
    },
    {
      title: 'Ongoing Support',
      description:
        'Going live is not the finish line—it is usually when the real questions start coming in. Browsers update, third-party APIs change their rules, and your team thinks of small improvements once they use the system every day. We stay around after handover to fix bugs quickly, push security updates, and make sensible tweaks as your business shifts. When something feels off on a busy morning, you have someone familiar with your code who picks up.',
      highlights: [
        'Quick bug fixes and regular checks after launch',
        'Routine updates for browsers, packages, and payment APIs',
        'Help with new reports or small workflow changes as you grow',
        'Reproducible fix notes so the same billing or UI glitch never returns',
        'Safe hotfix rollouts without taking the rest of your operations down'
      ],
      icon: 'bi-headset',
      image: '/assets/images/why-us/ongoingSupport.jpg',
      imageAlt: 'Technical support specialists with headsets at laptops',
      objectPosition: 'center 22%'
    },
    {
      title: 'Custom ERP & CRM Systems',
      description:
        'Off-the-shelf tools are great until you realize you are paying for four different subscriptions and still reconciling half your day in spreadsheets. We build ERP and CRM systems shaped around how your business actually moves—stock batches, expiry alerts, POS billing, GST invoices, supplier orders, and customer follow-ups under one roof. Less copy-pasting between apps, fewer billing mistakes, and a dashboard that gives owners an honest picture of sales at a glance.',
      highlights: [
        'Unified billing, batch-wise stock, expiry alerts, and GST invoicing',
        'Clear tracking for supplier orders, leads, and daily sales',
        'Cuts down double data entry across separate tools and sheets',
        'Role-specific dashboards for counter staff, store managers, and owners',
        'Automated low-stock reorder reminders and supplier ledger tracking',
        'Built-in audit trails for discounts, returns, and manual stock adjustments'
      ],
      icon: 'bi-diagram-3',
      image: '/assets/images/why-us/customErpCrm.png',
      imageAlt: 'Team analyzing CRM and ERP dashboards on dual monitors',
      objectPosition: 'center 30%'
    },
    {
      title: 'Clean, Maintainable Code',
      description:
        'Anyone can hack together a demo that looks fine for two weeks and turns into a headache six months later. We write code as if we are the ones who will have to debug it at midnight—organized Angular modules, strongly typed TypeScript and C#, readable naming, and separate layers for UI, logic, and data. That way, fixing one small bug never accidentally breaks three other screens, and your future team can actually read what is going on.',
      highlights: [
        'Well-structured Angular modules and clean, typed C# services',
        'Separated UI, business logic, and database layers',
        'Straightforward codebase that any future developer can pick up',
        'Consistent formatting, lint rules, and clear Git commit history',
        'Focused unit tests around billing, stock, and permission logic'
      ],
      icon: 'bi-layers',
      image: '/assets/images/why-us/cleanCode.jpg',
      imageAlt: 'Developer inspecting clean code on dual monitors',
      objectPosition: 'center 25%'
    },
    {
      title: 'Transparent Communication',
      description:
        'Nothing is more frustrating than chasing a developer for days just to get a vague "almost done." We keep things straightforward from the start: written scope, realistic timelines, and working staging links you can actually click through every week. If something turns out trickier than expected—or costs extra time—we tell you right away instead of hiding it until the invoice lands. You always know what is done, what is next, and what we need from you.',
      highlights: [
        'Clear written scope and honest effort estimates upfront',
        'Clickable staging links so you see real progress, not just slides',
        'Direct heads-up on trade-offs with no surprise charges',
        'Plain-English weekly notes covering blockers, next tasks, and approvals',
        'Every scope or cost change logged in writing before work begins'
      ],
      icon: 'bi-chat-square-text',
      image: '/assets/images/why-us/transparentCommunication.jpg',
      imageAlt: 'Client and engineering leads aligning during meeting',
      objectPosition: 'center 22%'
    },
    {
      title: 'On-Time Delivery',
      description:
        'A missed launch date throws off everything around it—marketing plans, staff training, and customer rollouts. Instead of disappearing for two months and dropping a giant build in your lap at the end, we ship in smaller, testable milestones. Hosting, payment gateways, and data imports get checked early instead of turning into a launch-week fire drill. That steady rhythm keeps deadlines realistic and launches calm.',
      highlights: [
        'Small, testable milestones instead of last-minute giant drops',
        'Hosting, gateways, and data imports sorted out early',
        'Predictable schedules you can actually plan launches around',
        'Scope lock per sprint so mid-build surprises do not derail the date',
        'Staging sign-offs before cutover so QA never stalls go-live',
        'Rollback and backup plans ready before touching production'
      ],
      icon: 'bi-clock-history',
      image: '/assets/images/why-us/onTimeDelivery.jpg',
      imageAlt: 'Sprint tracking board and delivery metrics on screen',
      objectPosition: 'center 45%'
    },
    {
      title: 'Performance Optimization',
      description:
        'Nobody likes waiting five seconds for a table to load or watching a checkout page freeze on a phone. We keep speed in mind while we build, not as an afterthought—lean frontend bundles, lazy-loaded routes, proper SQL indexes, paginated lists, compressed images, and sensible caching. We also test on normal mobile connections and real-sized datasets, so the app stays snappy even after a year of heavy daily use.',
      highlights: [
        'Lean bundles, lazy-loaded pages, and properly indexed SQL tables',
        'Smart pagination, image compression, and reduced repeat API calls',
        'Tested on everyday mobile networks and larger datasets',
        'Async queries and connection pooling so peak billing stays responsive',
        'Explicit image dimensions and decode hints to prevent layout shifts'
      ],
      icon: 'bi-speedometer2',
      image: '/assets/images/why-us/performanceOptimization.png',
      imageAlt: 'Performance telemetry and optimization dashboard',
      objectPosition: 'center 35%'
    },
    {
      title: 'Long-Term Partnership',
      description:
        'We are not here to deliver one build, send a bill, and vanish. A year from now your business will look different—new locations, new services, tighter rules, or fresh things worth automating—and your software should evolve right alongside it. Think of us as the tech partner you can ping before spending money on a new feature, ask to trim unnecessary cloud bills, or plan your next big upgrade with.',
      highlights: [
        'Honest second opinions before you invest in new features',
        'Periodic reviews to keep hosting and cloud costs reasonable',
        'Steady roadmap help as your team and services expand',
        'Scheduled database backups and disaster recovery drills as records grow',
        'Clean documentation so new hires or audits never slow you down',
        'Phased migrations for Angular, .NET, or desktop releases without downtime'
      ],
      icon: 'bi-building-check',
      image: '/assets/images/why-us/longTermPartnership.jpg',
      imageAlt: 'Leadership team in long-term strategy meeting',
      objectPosition: 'center 35%'
    }
  ];

  ngAfterViewInit(): void {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      this.headerVisible = true;
      this.splitRows?.forEach((ref) => {
        ref.nativeElement.classList.add('is-in-view');
      });
      return;
    }

    requestAnimationFrame(() => {
      this.headerVisible = true;
    });

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.classList.add('is-in-view');
            this.observer?.unobserve(el);
          }
        }
      },
      {
        threshold: 0.14,
        rootMargin: '0px 0px -6% 0px'
      }
    );

    this.splitRows?.forEach((ref) => this.observer?.observe(ref.nativeElement));
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  onImgError(event: Event): void {
    const img = event.target as HTMLImageElement | null;
    if (img?.parentElement) {
      img.parentElement.classList.add('is-missing');
    }
  }
}
