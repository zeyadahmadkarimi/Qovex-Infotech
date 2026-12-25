import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-enterprise-dxp-sitecore',standalone:true,imports:[CommonModule],templateUrl:'./enterprise-dxp-sitecore.component.html',styleUrl:'./enterprise-dxp-sitecore.component.css'})
export class EnterpriseDxpSitecoreComponent {
  readonly features = [{"title": "Experience architecture", "description": "Plan content structures, journeys and platform boundaries."}, {"title": "CMS implementation", "description": "Build authoring workflows and reusable experience components."}, {"title": "Integration & optimisation", "description": "Connect customer data, analytics and enterprise services."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Enterprise DXP & Sitecore — Enquiry'); }
}
