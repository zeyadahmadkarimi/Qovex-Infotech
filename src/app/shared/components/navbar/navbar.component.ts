
import { Component, HostListener, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { InquiryService } from '../../../core/services/inquiry.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

  menuOpen = signal(false);
  activeMenu = signal('');

  // Mobile services dropdown
  mobileServicesOpen = signal(false);

  constructor(private inquiry: InquiryService) {}

  openContact() {
    this.inquiry.open();
    this.menuOpen.set(false);
    this.mobileServicesOpen.set(false);
  }

  toggleMenu(name: string) {
    this.activeMenu.set(
      this.activeMenu() === name ? '' : name
    );
  }

  openMenu(name: string) {
    this.activeMenu.set(name);
  }

  closeMenus() {
    this.activeMenu.set('');
  }

  @HostListener('document:keydown.escape')
  closeAll() {
    this.menuOpen.set(false);
    this.activeMenu.set('');
    this.mobileServicesOpen.set(false);
  }
}
