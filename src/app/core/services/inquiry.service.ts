import { Injectable, signal } from '@angular/core';
@Injectable({providedIn:'root'})
export class InquiryService {
 readonly isOpen = signal(false);
 readonly subject = signal('Schedule Consultation');
 open(subject='Schedule Consultation'){this.subject.set(subject);this.isOpen.set(true);}
 close(){this.isOpen.set(false);}
}
