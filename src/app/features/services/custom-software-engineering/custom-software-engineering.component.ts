import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-custom-software-engineering',standalone:true,imports:[CommonModule],templateUrl:'./custom-software-engineering.component.html',styleUrl:'./custom-software-engineering.component.css'})
export class CustomSoftwareEngineeringComponent {
  readonly features = [{"title": "Web application engineering", "description": "Build responsive business platforms and customer-facing applications."}, {"title": "API & integration engineering", "description": "Connect systems with secure, documented interfaces."}, {"title": "Modernisation & quality", "description": "Improve legacy applications, testing and delivery practices."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Custom Software Engineering — Enquiry'); }
}
