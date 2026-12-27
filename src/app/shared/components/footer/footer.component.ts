import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { InquiryService } from '../../../core/services/inquiry.service';

interface FooterLink {
  label: string;
  path: string;
  fragment?: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  private readonly inquiry = inject(InquiryService);
  readonly currentYear = new Date().getFullYear();

  readonly companyLinks: readonly FooterLink[] = [
    { label: 'About Us', path: '/about' },
    { label: 'Our Team', path: '/about', fragment: 'leadership' },
    { label: 'Careers', path: '/careers' },
    { label: 'Partners', path: '/partners' },
    { label: 'Contact Us', path: '/contact' }
  ];

  readonly serviceLinks: readonly FooterLink[] = [
    { label: 'Website Development', path: '/services/website-development' },
    { label: 'Digital Marketing', path: '/services/digital-marketing' },
    { label: 'E-commerce Engineering', path: '/services/ecommerce-development' },
    { label: 'SEO & AI Search Optimisation', path: '/services/seo-ai-search' },
    { label: 'Performance Advertising', path: '/services/performance-ads' },
    { label: 'CRM & Marketing Automation', path: '/services/crm-automation' },
    { label: 'ERP & Enterprise Systems', path: '/services/erp-enterprise' },
    { label: 'Mobile App Engineering', path: '/services/mobile-app-development' }
  ];

  readonly resourceLinks: readonly FooterLink[] = [
    { label: 'Case Studies', path: '/case-studies' },
    { label: 'Blogs & Insights', path: '/blog' },
    { label: 'Our Approach', path: '/about', fragment: 'approach' },
    { label: 'FAQs', path: '/faq' }
  ];

  readonly productLinks: readonly string[] = [
    'Task & Productivity Suite',
    'University Management System',
    'Pharmacy & Inventory Suite',
    'CRM & Lead Automation Suite'
  ];

  openInquiry(subject: string): void {
    this.inquiry.open(subject);
  }
}
