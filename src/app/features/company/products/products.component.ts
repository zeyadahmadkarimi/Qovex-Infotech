import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-products',standalone:true,imports:[CommonModule],templateUrl:'./products.component.html',styleUrl:'./products.component.css'})
export class ProductsComponent {
  readonly features = [{"title": "Task & priority management", "description": "Organise work with clear ownership, due dates and priority levels."}, {"title": "Team coordination", "description": "Keep responsibilities and shared progress visible."}, {"title": "Notes & focus", "description": "Capture quick notes, favourites and useful context alongside work."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Products — Enquiry'); }
}
