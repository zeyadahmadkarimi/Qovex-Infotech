import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-workflow-hyperautomation',standalone:true,imports:[CommonModule],templateUrl:'./workflow-hyperautomation.component.html',styleUrl:'./workflow-hyperautomation.component.css'})
export class WorkflowHyperautomationComponent {
  readonly features = [{"title": "Process discovery", "description": "Map handoffs, bottlenecks and repeatable decision points."}, {"title": "Workflow orchestration", "description": "Coordinate tasks, notifications and approvals across teams."}, {"title": "Operational visibility", "description": "Track exceptions, throughput and process health."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Workflow & Hyperautomation — Enquiry'); }
}
