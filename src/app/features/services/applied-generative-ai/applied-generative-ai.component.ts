import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-applied-generative-ai',standalone:true,imports:[CommonModule],templateUrl:'./applied-generative-ai.component.html',styleUrl:'./applied-generative-ai.component.css'})
export class AppliedGenerativeAiComponent {
  readonly features = [{"title": "Knowledge assistants", "description": "Ground answers in approved enterprise content and make source context visible."}, {"title": "Document intelligence", "description": "Extract, classify and summarise information from business documents."}, {"title": "AI-enabled experiences", "description": "Integrate language models into internal tools and customer journeys."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Applied Generative AI — Enquiry'); }
}
