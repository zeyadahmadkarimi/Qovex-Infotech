import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-cloud-infrastructure-modernization',standalone:true,imports:[CommonModule],templateUrl:'./cloud-infrastructure-modernization.component.html',styleUrl:'./cloud-infrastructure-modernization.component.css'})
export class CloudInfrastructureModernizationComponent {
  readonly features = [{"title": "Cloud readiness & migration", "description": "Assess workloads, dependencies and migration paths."}, {"title": "Platform engineering", "description": "Establish environments, infrastructure as code and delivery foundations."}, {"title": "Resilience & cost governance", "description": "Improve observability, recovery and cloud cost visibility."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Cloud & Infrastructure Modernization — Enquiry'); }
}
