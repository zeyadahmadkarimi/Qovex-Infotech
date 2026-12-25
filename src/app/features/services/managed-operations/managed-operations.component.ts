import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-managed-operations',standalone:true,imports:[CommonModule],templateUrl:'./managed-operations.component.html',styleUrl:'./managed-operations.component.css'})
export class ManagedOperationsComponent {
  readonly features = [{"title": "Monitoring & alerting", "description": "Observe service health and surface meaningful signals."}, {"title": "Incident coordination", "description": "Define escalation, response ownership and communication."}, {"title": "Maintenance & optimisation", "description": "Plan updates, capacity reviews and recurring improvements."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('24/7 Managed Operations — Enquiry'); }
}
