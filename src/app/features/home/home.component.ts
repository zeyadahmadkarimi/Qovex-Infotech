import {
  Component,
  AfterViewInit,
  ElementRef,
  ViewChild,
  inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { InquiryService } from '../../core/services/inquiry.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { PricingComponent } from '../pricing/pricing.component';

interface ServiceItem {
  cardClass: string;
  icon: string;
  title: string;
  description: string;
}

interface PhaseItem {
  step: string;
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    SectionHeadingComponent,
    PricingComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements AfterViewInit {
  private readonly inquiry = inject(InquiryService);

  @ViewChild('heroVideo') private heroVideo?: ElementRef<HTMLVideoElement>;

  readonly services: readonly ServiceItem[] = [
    {
      cardClass: 'website-card',
      icon: 'bi-code-slash',
      title: 'Website Development',
      description: 'Fast, responsive websites designed to strengthen your brand and turn visitors into customers.'
    },
    {
      cardClass: 'marketing-card',
      icon: 'bi-megaphone',
      title: 'Digital Marketing',
      description: 'Connected digital campaigns that build awareness, reach the right audience and drive growth.'
    },
    {
      cardClass: 'ecommerce-card',
      icon: 'bi-cart3',
      title: 'E-commerce Development',
      description: 'Secure online stores with smooth shopping experiences, payments and order management.'
    },
    {
      cardClass: 'seo-card',
      icon: 'bi-search',
      title: 'SEO & AI Search Optimisation',
      description: 'Improve search visibility and help customers discover your business across search platforms and AI tools.'
    },
    {
      cardClass: 'ads-card',
      icon: 'bi-bullseye',
      title: 'Google & Meta Ads',
      description: 'Targeted paid campaigns focused on qualified leads, measurable results and smarter ad spend.'
    },
    {
      cardClass: 'crm-card',
      icon: 'bi-diagram-3',
      title: 'CRM & Marketing Automation',
      description: 'Streamline customer relationships, follow-ups and repetitive marketing workflows in one connected process.'
    },
    {
      cardClass: 'erp-card',
      icon: 'bi-buildings',
      title: 'ERP & Enterprise Solutions',
      description: 'Integrated business systems that bring operations, data and teams together with greater control.'
    },
    {
      cardClass: 'mobile-card',
      icon: 'bi-phone',
      title: 'Mobile App Development',
      description: 'Intuitive mobile applications built to keep your services and customer experiences within reach.'
    }
  ];

  readonly industries: readonly string[] = [
    'Healthcare & Life Sciences',
    'Retail & E-Commerce',
    'Financial Services',
    'Manufacturing & Logistics',
    'Education & EdTech',
    'Professional Services'
  ];

  readonly phases: readonly PhaseItem[] = [
    {
      step: '01',
      title: 'Discover',
      description: 'Understand business goals, users, workflows and technical constraints.'
    },
    {
      step: '02',
      title: 'Architect',
      description: 'Define scope, system architecture, milestones and delivery plan.'
    },
    {
      step: '03',
      title: 'Engineer',
      description: 'Build in focused iterations with quality and security checks.'
    },
    {
      step: '04',
      title: 'Deploy',
      description: 'Release, configure infrastructure and hand over documentation.'
    },
    {
      step: '05',
      title: 'Evolve',
      description: 'Support, maintain and enhance as business needs change.'
    }
  ];

  ngAfterViewInit(): void {
    const video = this.heroVideo?.nativeElement;
    if (!video) return;

    const prefersReducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      video.pause();
      return;
    }

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    video.play().catch(error => {
      console.warn('Hero video autoplay blocked:', error);
    });
  }

  contact(subject: string): void {
    this.inquiry.open(subject);
  }
}
