
import { Component, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { InquiryService } from '../../core/services/inquiry.service';
import { SectionHeadingComponent } from '../../shared/components/section-heading/section-heading.component';
import { PricingComponent } from '../pricing/pricing.component';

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

  services = [
    ['01', 'Software & Web Engineering', 'Business platforms, enterprise applications and high-performance websites.'],
    ['02', 'Cloud & DevOps', 'Cloud architecture, modernization, deployment automation and observability.'],
    ['03', 'Applied AI & Automation', 'Intelligent workflows, private RAG systems and practical AI integration.'],
    ['04', 'Cybersecurity Engineering', 'Security-first architecture, identity controls and application hardening.'],
    ['05', 'UI/UX & Product Design', 'Research-led interfaces, design systems and product experiences.'],
    ['06', 'Maintenance & Support', 'Ongoing technical care, optimization and enhancement retainers.']
  ];

  industries = [
    'Healthcare & Life Sciences',
    'Retail & E-Commerce',
    'Financial Services',
    'Manufacturing & Logistics',
    'Education & EdTech',
    'Professional Services'
  ];

  phases = [
    ['01', 'Discover', 'Understand business goals, users, workflows and technical constraints.'],
    ['02', 'Architect', 'Define scope, system architecture, milestones and delivery plan.'],
    ['03', 'Engineer', 'Build in focused iterations with quality and security checks.'],
    ['04', 'Deploy', 'Release, configure infrastructure and hand over documentation.'],
    ['05', 'Evolve', 'Support, maintain and enhance as business needs change.']
  ];

  constructor(private inquiry: InquiryService) {}

  ngAfterViewInit(): void {
    const video = document.querySelector(
      '.hero-video'
    ) as HTMLVideoElement | null;

    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.autoplay = true;

    video.play().catch(error => {
      console.warn('Hero video autoplay blocked:', error);
    });
  }

  contact(subject: string) {
    this.inquiry.open(subject);
  }
}
