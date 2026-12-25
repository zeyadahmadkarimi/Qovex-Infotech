import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { InquiryModalComponent } from './shared/components/inquiry-modal/inquiry-modal.component';
@Component({selector:'app-root',standalone:true,imports:[RouterOutlet,NavbarComponent,FooterComponent,InquiryModalComponent],templateUrl:'./app.component.html',styleUrl:'./app.component.css'})
export class AppComponent {}
