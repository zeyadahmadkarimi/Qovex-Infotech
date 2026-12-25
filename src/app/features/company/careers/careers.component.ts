import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-careers',standalone:true,imports:[CommonModule],templateUrl:'./careers.component.html',styleUrl:'./careers.component.css'})
export class CareersComponent {
  readonly features = [{"title": "Engineering mindset", "description": "Care about maintainable code, quality and real user needs."}, {"title": "Keep learning", "description": "Share knowledge, ask good questions and improve your craft."}, {"title": "Work with purpose", "description": "Connect day-to-day tasks to customer and business outcomes."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Careers — Enquiry'); }
}
