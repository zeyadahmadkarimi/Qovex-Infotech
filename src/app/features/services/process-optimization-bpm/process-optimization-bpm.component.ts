import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-process-optimization-bpm',standalone:true,imports:[CommonModule],templateUrl:'./process-optimization-bpm.component.html',styleUrl:'./process-optimization-bpm.component.css'})
export class ProcessOptimizationBpmComponent {
  readonly features = [{"title": "Process assessment", "description": "Document current-state journeys, roles and bottlenecks."}, {"title": "BPM implementation", "description": "Configure workflows, business rules and approvals."}, {"title": "Continuous improvement", "description": "Use operational feedback to refine process performance."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Process Optimization & BPM — Enquiry'); }
}
