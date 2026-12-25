import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-digital-workplace-engineering',standalone:true,imports:[CommonModule],templateUrl:'./digital-workplace-engineering.component.html',styleUrl:'./digital-workplace-engineering.component.css'})
export class DigitalWorkplaceEngineeringComponent {
  readonly features = [{"title": "Workplace architecture", "description": "Plan collaboration, identity and device experience foundations."}, {"title": "Workflow integration", "description": "Connect approvals, knowledge and business applications."}, {"title": "Adoption & governance", "description": "Support secure configuration, enablement and continuous refinement."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Digital Workplace Engineering — Enquiry'); }
}
