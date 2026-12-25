import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-resources',standalone:true,imports:[CommonModule],templateUrl:'./resources.component.html',styleUrl:'./resources.component.css'})
export class ResourcesComponent {
  readonly features = [{"title": "Engineering notes", "description": "Architecture, APIs, quality and maintainable software delivery."}, {"title": "AI & automation insights", "description": "Practical patterns for applying AI to real workflows."}, {"title": "Cloud & security guides", "description": "Modern infrastructure, resilience and identity-first security."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Resources — Enquiry'); }
}
