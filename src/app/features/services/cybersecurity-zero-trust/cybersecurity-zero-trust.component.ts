import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-cybersecurity-zero-trust',standalone:true,imports:[CommonModule],templateUrl:'./cybersecurity-zero-trust.component.html',styleUrl:'./cybersecurity-zero-trust.component.css'})
export class CybersecurityZeroTrustComponent {
  readonly features = [{"title": "Identity & access", "description": "Apply least privilege, strong authentication and access governance."}, {"title": "Application security", "description": "Integrate secure design, testing and remediation into delivery."}, {"title": "Zero-trust foundations", "description": "Improve segmentation, verification and security visibility."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Cybersecurity & Zero-Trust — Enquiry'); }
}
