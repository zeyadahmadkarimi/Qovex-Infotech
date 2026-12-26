import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { InquiryService } from '../../../core/services/inquiry.service';

interface StatItem {
  icon: string;
  value: string;
  label: string;
}

interface PillarItem {
  icon: string;
  title: string;
  description: string;
}

interface JourneyItem {
  year: string;
  icon: string;
  text: string;
  active?: boolean;
}

interface ValueItem {
  icon: string;
  title: string;
  description: string;
}

interface LeaderSocialLinks {
  linkedin?: string;
  github?: string;
  email?: string;
}

interface LeaderItem {
  name: string;
  role: string;
  image: string;
  alt: string;
  bio: string;
  linkLabel: string;
  socials: LeaderSocialLinks;
  expanded?: boolean;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent implements AfterViewInit, OnDestroy {
  private readonly inquiry = inject(InquiryService);
  private observer?: IntersectionObserver;

  @ViewChild('heroRule') private heroRule?: ElementRef<HTMLHRElement>;

  readonly stats: readonly StatItem[] = [
    { icon: 'bi-calendar-check', value: '5+', label: 'Years of Experience' },
    { icon: 'bi-layers', value: '50+', label: 'Projects Delivered' },
    { icon: 'bi-people', value: '30+', label: 'Happy Clients' },
    { icon: 'bi-star', value: '98%', label: 'Client Satisfaction' }
  ];

  readonly pillars: readonly PillarItem[] = [
    {
      icon: 'bi-code-slash',
      title: 'Practical Solutions',
      description: 'Business-focused and result-oriented development.'
    },
    {
      icon: 'bi-layers',
      title: 'Scalable & Secure',
      description: 'Built for performance, reliability, and growth.'
    },
    {
      icon: 'bi-people',
      title: 'Experienced Team',
      description: 'A skilled and dedicated team with real-world experience.'
    },
    {
      icon: 'bi-headset',
      title: 'Ongoing Support',
      description: 'Continuous assistance for smooth operations.'
    }
  ];

  readonly journey: readonly JourneyItem[] = [
    { year: '2021', icon: 'bi-flower1', text: 'The idea was born' },
    { year: '2022', icon: 'bi-people', text: 'Team & foundation' },
    { year: '2023', icon: 'bi-diagram-3', text: 'First major project' },
    { year: '2024', icon: 'bi-bar-chart-line', text: 'Expanded service offerings' },
    { year: '2025', icon: 'bi-share', text: 'Growing client base' },
    { year: '2026', icon: 'bi-rocket-takeoff', text: 'Scaling for greater impact', active: true }
  ];

  readonly values: readonly ValueItem[] = [
    {
      icon: 'bi-gem',
      title: 'Integrity',
      description: 'We believe in transparent and honest collaboration.'
    },
    {
      icon: 'bi-lightning-charge',
      title: 'Innovation',
      description: 'We continuously explore better and smarter ways.'
    },
    {
      icon: 'bi-people',
      title: 'Collaboration',
      description: 'We grow together with our clients and team.'
    },
    {
      icon: 'bi-shield-check',
      title: 'Reliability',
      description: 'We deliver what we promise, with long-term support.'
    }
  ];

  leaders: LeaderItem[] = [
    {
      name: 'Zeyad Ahmad Karimi',
      role: 'Founder & CEO',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
      alt: 'Zeyad Ahmad Karimi - Founder and CEO',
      bio: 'Guides product strategy, partnerships, and full-stack architecture across Qovex Infotech.',
      linkLabel: "Read Zeyad's bio",
      socials: {
        linkedin: 'https://www.linkedin.com',
        github: 'https://github.com/zeyadahmadkarimi',
        email: 'mailto:hello@qovexinfotech.com'
      }
    },
    {
      name: 'Eabad Ahmad Karimi',
      role: 'Chief Technology Officer',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
      alt: 'Eabad Ahmad Karimi - Chief Technology Officer',
      bio: 'Owns system architecture, API security, database modeling, and release reliability.',
      linkLabel: "Read Eabad's bio",
      socials: {
        linkedin: 'https://www.linkedin.com',
        github: 'https://github.com',
        email: 'mailto:tech@qovexinfotech.com'
      }
    },
    {
      name: 'Rohan Malhotra',
      role: 'VP of Engineering',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
      alt: 'Rohan Malhotra - VP of Engineering',
      bio: 'Coordinates sprint delivery, code reviews, and CI/CD automation for client builds.',
      linkLabel: "Read Rohan's bio",
      socials: {
        linkedin: 'https://www.linkedin.com',
        github: 'https://github.com',
        email: 'mailto:engineering@qovexinfotech.com'
      }
    },
    {
      name: 'Neha Kulkarni',
      role: 'Head of Product & Design',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
      alt: 'Neha Kulkarni - Head of Product and Design',
      bio: 'Shapes editorial interfaces, workflow clarity, and design systems for web apps.',
      linkLabel: "Read Neha's bio",
      socials: {
        linkedin: 'https://www.linkedin.com',
        email: 'mailto:design@qovexinfotech.com'
      }
    },
    {
      name: 'Siddharth Nair',
      role: 'Director of Cloud & Ops',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80',
      alt: 'Siddharth Nair - Director of Cloud and Ops',
      bio: 'Manages hosting uptime, licensing infrastructure, monitoring, and support SLAs.',
      linkLabel: "Read Siddharth's bio",
      socials: {
        linkedin: 'https://www.linkedin.com',
        github: 'https://github.com',
        email: 'mailto:ops@qovexinfotech.com'
      }
    },
    {
      name: 'Ananya Sen',
      role: 'Head of Client Delivery',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
      alt: 'Ananya Sen - Head of Client Delivery',
      bio: 'Aligns project scopes, milestones, and stakeholder updates from kickoff to launch.',
      linkLabel: "Read Ananya's bio",
      socials: {
        linkedin: 'https://www.linkedin.com',
        email: 'mailto:delivery@qovexinfotech.com'
      }
    }
  ];

  ngAfterViewInit(): void {
    const rule = this.heroRule?.nativeElement;
    if (!rule) return;

    if (typeof IntersectionObserver === 'undefined') {
      rule.classList.add('is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            rule.classList.add('is-visible');
            this.observer?.disconnect();
            break;
          }
        }
      },
      { threshold: 0.2 }
    );

    this.observer.observe(rule);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  toggleBio(leader: LeaderItem): void {
    leader.expanded = !leader.expanded;
  }

  contact(subject: string): void {
    this.inquiry.open(subject);
  }
}
