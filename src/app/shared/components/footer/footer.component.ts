import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-footer',standalone:true,imports:[RouterLink],templateUrl:'./footer.component.html',styleUrl:'./footer.component.scss'})
export class FooterComponent {year=new Date().getFullYear();constructor(private inquiry:InquiryService){} openPolicy(){this.inquiry.open('Hosting, Domain & Third-Party Services Policy');}}
