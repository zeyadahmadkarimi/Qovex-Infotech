import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-why-us',standalone:true,imports:[CommonModule],templateUrl:'./why-us.component.html',styleUrl:'./why-us.component.css'})
export class WhyUsComponent {
  readonly features = [{"title": "Direct collaboration", "description": "Work closely with the people making product and business decisions."}, {"title": "Built for continuity", "description": "Readable systems, documentation and thoughtful handover reduce dependency."}, {"title": "Security-aware delivery", "description": "Privacy, access and risk are considered throughout the lifecycle."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Why Us — Enquiry'); }
}
