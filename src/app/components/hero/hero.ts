import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class HeroComponent {
  achievements = [
    { number: '10+ Years', label: 'Experience', icon: 'fa-solid fa-calendar-check' },
    { number: '1000+', label: 'Projects Completed', icon: 'fa-solid fa-circle-check' },
    { number: 'Quality', label: 'Assured', icon: 'fa-solid fa-shield-halved' },
    { number: 'Trusted', label: 'Industrial Partner', icon: 'fa-solid fa-handshake' }
  ];

  scrollToContact() {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
