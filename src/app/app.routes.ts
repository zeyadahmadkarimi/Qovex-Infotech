
import { Routes } from '@angular/router';

import { HomeComponent } from './features/home/home.component';

// Company
import { AboutComponent } from './features/company/about/about.component';
import { WhyUsComponent } from './features/company/why-us/why-us.component';
import { ResourcesComponent } from './features/company/resources/resources.component';
import { PartnersComponent } from './features/company/partners/partners.component';
import { CareersComponent } from './features/company/careers/careers.component';
import { ProductsComponent } from './features/company/products/products.component';

// Services
import { AppliedGenerativeAiComponent } from './features/services/applied-generative-ai/applied-generative-ai.component';
import { AutonomousAiAgentsComponent } from './features/services/autonomous-ai-agents/autonomous-ai-agents.component';
import { WorkflowHyperautomationComponent } from './features/services/workflow-hyperautomation/workflow-hyperautomation.component';
import { CustomSoftwareEngineeringComponent } from './features/services/custom-software-engineering/custom-software-engineering.component';
import { EnterpriseDxpSitecoreComponent } from './features/services/enterprise-dxp-sitecore/enterprise-dxp-sitecore.component';
import { ProcessOptimizationBpmComponent } from './features/services/process-optimization-bpm/process-optimization-bpm.component';
import { CloudInfrastructureModernizationComponent } from './features/services/cloud-infrastructure-modernization/cloud-infrastructure-modernization.component';
import { ManagedOperationsComponent } from './features/services/managed-operations/managed-operations.component';
import { DigitalWorkplaceEngineeringComponent } from './features/services/digital-workplace-engineering/digital-workplace-engineering.component';
import { CybersecurityZeroTrustComponent } from './features/services/cybersecurity-zero-trust/cybersecurity-zero-trust.component';
import { DedicatedEngineeringTalentComponent } from './features/services/dedicated-engineering-talent/dedicated-engineering-talent.component';

export const routes: Routes = [

  // Home
  {
    path: '',
    component: HomeComponent,
    title: 'QOVEX INFOTECH | Enterprise Technology'
  },

  // Company
  {
    path: 'about',
    component: AboutComponent,
    title: 'About | QOVEX INFOTECH'
  },
  {
    path: 'why-us',
    component: WhyUsComponent,
    title: 'Why Us | QOVEX INFOTECH'
  },
  {
    path: 'resources',
    component: ResourcesComponent,
    title: 'Resources | QOVEX INFOTECH'
  },
  {
    path: 'partners',
    component: PartnersComponent,
    title: 'Partners | QOVEX INFOTECH'
  },
  {
    path: 'careers',
    component: CareersComponent,
    title: 'Careers | QOVEX INFOTECH'
  },
  {
    path: 'products',
    component: ProductsComponent,
    title: 'Products | QOVEX INFOTECH'
  },

  // Services
  {
    path: 'services/applied-generative-ai',
    component: AppliedGenerativeAiComponent,
    title: 'Applied Generative AI | QOVEX INFOTECH'
  },
  {
    path: 'services/autonomous-ai-agents',
    component: AutonomousAiAgentsComponent,
    title: 'Autonomous AI Agents | QOVEX INFOTECH'
  },
  {
    path: 'services/workflow-hyperautomation',
    component: WorkflowHyperautomationComponent,
    title: 'Workflow & Hyperautomation | QOVEX INFOTECH'
  },
  {
    path: 'services/custom-software-engineering',
    component: CustomSoftwareEngineeringComponent,
    title: 'Custom Software Engineering | QOVEX INFOTECH'
  },
  {
    path: 'services/enterprise-dxp-sitecore',
    component: EnterpriseDxpSitecoreComponent,
    title: 'Enterprise DXP & Sitecore | QOVEX INFOTECH'
  },
  {
    path: 'services/process-optimization-bpm',
    component: ProcessOptimizationBpmComponent,
    title: 'Process Optimization & BPM | QOVEX INFOTECH'
  },
  {
    path: 'services/cloud-infrastructure-modernization',
    component: CloudInfrastructureModernizationComponent,
    title: 'Cloud & Infrastructure Modernization | QOVEX INFOTECH'
  },
  {
    path: 'services/managed-operations',
    component: ManagedOperationsComponent,
    title: '24/7 Managed Operations | QOVEX INFOTECH'
  },
  {
    path: 'services/digital-workplace-engineering',
    component: DigitalWorkplaceEngineeringComponent,
    title: 'Digital Workplace Engineering | QOVEX INFOTECH'
  },
  {
    path: 'services/cybersecurity-zero-trust',
    component: CybersecurityZeroTrustComponent,
    title: 'Cybersecurity & Zero-Trust | QOVEX INFOTECH'
  },
  {
    path: 'services/dedicated-engineering-talent',
    component: DedicatedEngineeringTalentComponent,
    title: 'Dedicated Engineering Talent | QOVEX INFOTECH'
  },

  // Wildcard
  {
    path: '**',
    redirectTo: ''
  }

];
