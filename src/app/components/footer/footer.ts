import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class FooterComponent {
  scrollToSection(sectionId: string) {
    // Notify the navbar to prevent active section scroll detection during programmatic jump
    window.dispatchEvent(new CustomEvent('programmatic-scroll-start', { detail: { targetSection: sectionId } }));

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const path = sectionId === 'home' ? '/' : '/' + sectionId;
    window.history.pushState(null, '', path);
  }
}
