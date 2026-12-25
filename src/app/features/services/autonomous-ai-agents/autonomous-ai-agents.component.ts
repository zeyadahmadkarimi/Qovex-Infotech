import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-autonomous-ai-agents',standalone:true,imports:[CommonModule],templateUrl:'./autonomous-ai-agents.component.html',styleUrl:'./autonomous-ai-agents.component.css'})
export class AutonomousAiAgentsComponent {
  readonly features = [{"title": "Task orchestration", "description": "Coordinate multi-step processes across approved systems."}, {"title": "Tool integrations", "description": "Connect agents to APIs and enterprise tools with scoped permissions."}, {"title": "Human oversight", "description": "Add approvals, audit trails and exception handling."}];
  constructor(private inquiry: InquiryService) {}
  contact() { this.inquiry.open('Autonomous AI Agents — Enquiry'); }
}
