import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-partners',standalone:true,imports:[CommonModule],templateUrl:'./partners.component.html',styleUrl:'./partners.component.css'})
export class PartnersComponent {
  readonly features = [{"title": "Technology ecosystem", "description": "Align platforms, tools and integrations to the customer environment."}, {"title": "Delivery collaboration", "description": "Bring specialist capability into a coordinated delivery model."}, {"title": "Shared accountability", "description": "Keep ownership, communication and outcomes clear."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Partners — Enquiry'); }
}
