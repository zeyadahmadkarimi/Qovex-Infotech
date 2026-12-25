import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InquiryService } from '../../core/services/inquiry.service';
type Plan={name:string;price:string;badge:string;tagline:string;delivery:string;support:string;popular?:boolean;features:string[]};
type Category={id:string;label:string;plans:Plan[]};
@Component({selector:'app-pricing',standalone:true,imports:[CommonModule],templateUrl:'./pricing.component.html',styleUrl:'./pricing.component.scss'})
export class PricingComponent {
 active=signal('web');
 categories:Category[]=[
 {id:'web',label:'Web Development',plans:[
 {name:'Starter',price:'₹14,999',badge:'One-time',tagline:'A focused website to establish your digital presence.',delivery:'7 – 10 Days',support:'1 Month',features:['Up to 5 Pages','Responsive Layout','Contact Form','Basic On-page SEO','Social Media Integration']},
 {name:'Basic',price:'₹29,999',badge:'One-time',tagline:'A polished business website built to convert.',delivery:'10 – 15 Days',support:'3 Months',features:['Up to 10 Pages','Custom UI Design','CMS Integration','Analytics Setup','Performance Optimization']},
 {name:'Standard',price:'₹49,999',badge:'One-time',tagline:'A complete digital experience for growing teams.',delivery:'15 – 25 Days',support:'3 Months',popular:true,features:['Up to 15 Pages','Advanced Interactions','Blog / CMS','Lead Management','Technical SEO']},
 {name:'Professional',price:'₹79,999',badge:'One-time',tagline:'Advanced website with custom business workflows.',delivery:'25 – 35 Days',support:'6 Months',features:['Custom Functionality','API Integrations','Admin Dashboard','Advanced SEO','Security Hardening']},
 {name:'Business Pro',price:'₹1,19,999',badge:'One-time',tagline:'A scalable web platform for complex operations.',delivery:'35 – 50 Days',support:'6 Months',features:['Custom Web Application','Role-based Access','Database Architecture','Automation Workflows','Analytics Dashboard']},
 {name:'Enterprise',price:'₹1,79,999+',badge:'Custom',tagline:'A bespoke platform engineered around your business.',delivery:'Custom',support:'12 Months',features:['Enterprise Architecture','Custom Integrations','Advanced Security','Dedicated Project Manager','SLA-based Support (Optional)']}]},
 {id:'mobile',label:'Mobile Apps',plans:[
 {name:'Starter',price:'₹39,999',badge:'One-time',tagline:'Launch a clean MVP mobile app for validation.',delivery:'15 – 20 Days',support:'1 Month',features:['Single Platform (Android)','Up to 5 Core Screens','Material UI','API / Firebase Hookup','Play Store Build Ready']},
 {name:'Basic',price:'₹64,999',badge:'One-time',tagline:'Polished cross-platform app for early traction.',delivery:'20 – 28 Days',support:'3 Months',features:['Android + iOS','Up to 10 Screens','Custom Brand UI','Push Notifications','User Profile & Settings']},
 {name:'Standard',price:'₹99,999',badge:'One-time',tagline:'Full-featured app with admin dashboard control.',delivery:'28 – 40 Days',support:'3 Months',popular:true,features:['Up to 16 Screens','Web Admin Panel','Payment Gateway','Search & Filters','Analytics Integration']},
 {name:'Professional',price:'₹1,49,999',badge:'One-time',tagline:'Scalable architecture for growing user bases.',delivery:'35 – 50 Days',support:'6 Months',features:['Real-time Alerts','Role-based Access','Maps Integration','CI/CD Builds','Performance Profiling']},
 {name:'Business Pro',price:'₹2,19,999',badge:'One-time',tagline:'High-concurrency commerce and service ecosystems.',delivery:'45 – 65 Days',support:'6 Months',features:['Multi-role Apps','Offline Sync','ERP / CRM APIs','Subscription & Wallet','Security Hardening']},
 {name:'Enterprise',price:'₹2,99,999+',badge:'Custom',tagline:'Mission-critical native or hybrid mobility suite.',delivery:'60+ Days',support:'12 Months',features:['Custom Native / Flutter','API Gateway','Cloud Backend','Dedicated QA','SLA-based Support']}]},
 {id:'software',label:'Software / CRM / ERP',plans:[
 {name:'Starter',price:'₹49,999',badge:'One-time',tagline:'Focused internal tool for small operations.',delivery:'14 – 21 Days',support:'1 Month',features:['1 Core Module','Single Admin Role','CRUD Data Tables','CSV / Excel Export','Secure Login']},
 {name:'Basic',price:'₹89,999',badge:'One-time',tagline:'Streamlined CRM for growing sales teams.',delivery:'21 – 30 Days',support:'3 Months',features:['Up to 3 Modules','Admin + Staff Roles','Lead Pipeline','Email / WhatsApp Alerts','KPI Dashboard']},
 {name:'Standard',price:'₹1,49,999',badge:'One-time',tagline:'Unified CRM and operations suite with billing.',delivery:'30 – 45 Days',support:'3 Months',popular:true,features:['CRM + Invoicing','Multi-role Permissions','PDF Quotes','Payment Integration','Custom Reports']},
 {name:'Professional',price:'₹2,49,999',badge:'One-time',tagline:'End-to-end ERP modules for mid-size firms.',delivery:'45 – 60 Days',support:'6 Months',features:['Inventory & Procurement','Attendance & Payroll','Vendor Portal','REST API Integrations','Approval Workflows']},
 {name:'Business Pro',price:'₹3,99,999',badge:'One-time',tagline:'Multi-branch ERP with real-time analytics.',delivery:'60 – 85 Days',support:'6 Months',features:['Multi-Branch Data','Finance & Ledger','BI Dashboards','Automated Notifications','High Availability']},
 {name:'Enterprise',price:'₹5,49,999+',badge:'Custom',tagline:'Bespoke enterprise platform engineered at scale.',delivery:'90+ Days',support:'12 Months',features:['Microservices Architecture','SSO / LDAP','Legacy ERP Migration','DevOps Pipeline','Dedicated Project Manager']}]},
 {id:'ecommerce',label:'E-Commerce',plans:[
 {name:'Starter',price:'₹19,999',badge:'One-time',tagline:'Clean online store to start selling fast.',delivery:'7 – 10 Days',support:'1 Month',features:['Up to 30 Products','Responsive Storefront','Cart & Checkout','Payment Gateway','Order Email Alerts']},
 {name:'Basic',price:'₹34,999',badge:'One-time',tagline:'Full catalog store with coupon and shipping tools.',delivery:'10 – 14 Days',support:'3 Months',features:['Up to 150 Products','Categories & Filters','Coupon Engine','Shipping Integration','GST Invoice']},
 {name:'Standard',price:'₹54,999',badge:'One-time',tagline:'High-converting D2C storefront built for scale.',delivery:'14 – 21 Days',support:'3 Months',popular:true,features:['Unlimited Products','Custom UI/UX','Abandoned Cart','WhatsApp Updates','SEO Optimization']},
 {name:'Professional',price:'₹84,999',badge:'One-time',tagline:'Advanced store with inventory and CRM sync.',delivery:'21 – 30 Days',support:'6 Months',features:['Inventory Management','Multiple Payments','Wishlist & Reviews','CRM Automation','Admin Panel']},
 {name:'Business Pro',price:'₹1,29,999',badge:'One-time',tagline:'Multi-currency or B2B wholesale platform.',delivery:'30 – 45 Days',support:'6 Months',features:['B2B Pricing','Multi-Currency','ERP Sync','Sales Analytics','Subscription Billing']},
 {name:'Enterprise',price:'₹1,99,999+',badge:'Custom',tagline:'Headless marketplace or enterprise commerce.',delivery:'45+ Days',support:'12 Months',features:['Multi-Vendor Marketplace','Headless Frontend','High-concurrency Checkout','AI Recommendations','Dedicated Project Manager']}]},
 {id:'uiux',label:'UI/UX Design',plans:[
 {name:'Starter',price:'₹11,999',badge:'One-time',tagline:'Clean wireframes and landing page visual kit.',delivery:'3 – 5 Days',support:'1 Round',features:['Up to 3 Screens','Desktop + Mobile','Figma Source File','Color & Typography','2 Revision Cycles']},
 {name:'Basic',price:'₹24,999',badge:'One-time',tagline:'Cohesive UI design for small web/app builds.',delivery:'5 – 8 Days',support:'2 Rounds',features:['Up to 8 Screens','Wireframes','Component Style Guide','Interactive States','Developer Handoff']},
 {name:'Standard',price:'₹39,999',badge:'One-time',tagline:'End-to-end UX flow and clickable prototype.',delivery:'8 – 12 Days',support:'3 Rounds',popular:true,features:['Up to 15 Screens','User Journey Mapping','Figma Prototype','Responsive Breakpoints','UX Review Call']},
 {name:'Professional',price:'₹64,999',badge:'One-time',tagline:'Scalable design system for SaaS and web apps.',delivery:'12 – 18 Days',support:'4 Rounds',features:['Up to 25 Screens','Design System','Auto-layout Components','Accessibility Review','Error States']},
 {name:'Business Pro',price:'₹99,999',badge:'One-time',tagline:'Multi-platform product suite architecture.',delivery:'18 – 26 Days',support:'Priority',features:['Web + Mobile + Admin','Light & Dark Mode','Micro-interactions','Usability Notes','Design QA']},
 {name:'Enterprise',price:'₹1,49,999+',badge:'Custom',tagline:'Dedicated design team and governance library.',delivery:'30+ Days',support:'Ongoing',features:['Multi-brand System','Stakeholder Workshops','Research & UX Audits','Dedicated Design Lead','SLA-based Support']}]},
 {id:'maintenance',label:'Maintenance',plans:[
 {name:'Starter',price:'₹4,999',badge:'/month',tagline:'Essential care to keep your website running.',delivery:'Monthly',support:'Email',features:['Monthly Health Check','Uptime Monitoring','Basic Bug Fixes (2 hrs)','Minor Text Updates','Backup Verification']},
 {name:'Basic',price:'₹9,999',badge:'/month',tagline:'Routine patching and content refresh support.',delivery:'Monthly',support:'Email + WhatsApp',features:['Bi-weekly Health Checks','Security Patches','Bug Fixes (5 hrs/mo)','Content & Banner Edits','Monthly Summary']},
 {name:'Standard',price:'₹17,999',badge:'/month',tagline:'Proactive care for active business platforms.',delivery:'Monthly',support:'Priority',popular:true,features:['Weekly Monitoring','Speed Optimization','Enhancements (10 hrs/mo)','Database Optimization','4-hour Response Target']},
 {name:'Professional',price:'₹29,999',badge:'/month',tagline:'Continuous engineering and release support.',delivery:'Monthly',support:'Priority',features:['20 Engineer Hours','API Maintenance','Staging Checks','Security Reports','Roadmap Review']},
 {name:'Business Pro',price:'₹49,999',badge:'/month',tagline:'High-availability operations for growing platforms.',delivery:'Monthly',support:'24/7 Alerts',features:['35 Engineering Hours','Cloud Monitoring','Incident Triage','Backup Drills','Performance Dashboards']},
 {name:'Enterprise',price:'₹79,999+',badge:'Custom',tagline:'Custom SLA-backed managed IT operations.',delivery:'Retainer',support:'24/7 SLA',features:['Dedicated Support Pod','Uptime Governance','Security Audit Support','Enhancement Queue','Account Manager']}]}
 ];
 get selected(){return this.categories.find(c=>c.id===this.active())??this.categories[0];}
 constructor(private inquiry:InquiryService){}
 choose(plan:Plan){this.inquiry.open(`${plan.name} ${this.selected.label} — ${plan.price}`);}
}
