import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InquiryService } from '../../../core/services/inquiry.service';
@Component({selector:'app-inquiry-modal',standalone:true,imports:[CommonModule,FormsModule],templateUrl:'./inquiry-modal.component.html',styleUrl:'./inquiry-modal.component.scss'})
export class InquiryModalComponent {
 name='';phone='';email='';scope='';submitted=false;
 constructor(public inquiry:InquiryService){}
 submit(){this.submitted=true;}
 close(){this.inquiry.close();this.submitted=false;this.name=this.phone=this.email=this.scope='';}
}
