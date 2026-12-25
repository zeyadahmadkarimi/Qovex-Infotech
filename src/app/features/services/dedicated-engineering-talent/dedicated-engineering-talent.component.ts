import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-dedicated-engineering-talent',standalone:true,imports:[CommonModule],templateUrl:'./dedicated-engineering-talent.component.html',styleUrl:'./dedicated-engineering-talent.component.css'})
export class DedicatedEngineeringTalentComponent {
  readonly features = [{"title": "Team augmentation", "description": "Add skills aligned to defined roles and outcomes."}, {"title": "Delivery integration", "description": "Work within your ceremonies, tools and engineering standards."}, {"title": "Continuity & knowledge", "description": "Support documentation, collaboration and smooth transitions."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Dedicated Engineering Talent — Enquiry'); }
}
