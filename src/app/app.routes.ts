
import { Routes } from '@angular/router';

import { HomeComponent } from './features/home/home.component';

// Company
import { AboutComponent } from './features/company/about/about.component';
import { WhyUsComponent } from './features/company/why-us/why-us.component';
import { ResourcesComponent } from './features/company/resources/resources.component';
import { PartnersComponent } from './features/company/partners/partners.component';
import { CareersComponent } from './features/company/careers/careers.component';
import { ProductsComponent } from './features/company/products/products.component';

// Services — New Components
import { WebsiteDevelopment as WebsiteDevelopmentComponent } from './features/services/websiteDevelopment/websiteDevelopment.component';
import { DigitalMarketing as DigitalMarketingComponent } from './features/services/digitalMarketing/digitalMarketing.component';
import { EcommerceDevelopment as EcommerceDevelopmentComponent } from './features/services/ecommerceDevelopment/ecommerceDevelopment.component';
import { SeoAiOptimisation as SeoAiOptimisationComponent } from './features/services/seoAiOptimisation/seoAiOptimisation.component';
import { GoogleMetaAds as GoogleMetaAdsComponent } from './features/services/googleMetaAds/googleMetaAds.component';
import { CrmMarketingAutomation as CrmMarketingAutomationComponent } from './features/services/crmMarketingAutomation/crmMarketingAutomation.component';
import { ErpEnterpriseSolutions as ErpEnterpriseSolutionsComponent } from './features/services/erpEnterpriseSolutions/erpEnterpriseSolutions.component';
import { MobileAppDevelopment as MobileAppDevelopmentComponent } from './features/services/mobileAppDevelopment/mobileAppDevelopment.component';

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
    path: 'services/website-development',
    component: WebsiteDevelopmentComponent,
    title: 'Website Development | QOVEX INFOTECH'
  },
  {
    path: 'services/digital-marketing',
    component: DigitalMarketingComponent,
    title: 'Digital Marketing | QOVEX INFOTECH'
  },
  {
    path: 'services/ecommerce-development',
    component: EcommerceDevelopmentComponent,
    title: 'E-commerce Development | QOVEX INFOTECH'
  },
  {
    path: 'services/seo-ai-optimisation',
    component: SeoAiOptimisationComponent,
    title: 'SEO & AI Search Optimisation | QOVEX INFOTECH'
  },
  {
    path: 'services/google-meta-ads',
    component: GoogleMetaAdsComponent,
    title: 'Google & Meta Ads | QOVEX INFOTECH'
  },
  {
    path: 'services/crm-marketing-automation',
    component: CrmMarketingAutomationComponent,
    title: 'CRM & Marketing Automation | QOVEX INFOTECH'
  },
  {
    path: 'services/erp-enterprise-solutions',
    component: ErpEnterpriseSolutionsComponent,
    title: 'ERP & Enterprise Solutions | QOVEX INFOTECH'
  },
  {
    path: 'services/mobile-app-development',
    component: MobileAppDevelopmentComponent,
    title: 'Mobile App Development | QOVEX INFOTECH'
  },

  // Wildcard
  {
    path: '**',
    redirectTo: ''
  }

];
