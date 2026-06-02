import { Component, HostListener, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent implements OnInit, OnDestroy {
  isMenuOpen = signal(false);
  isScrolled = signal(false);
  activeSection = signal('home');

  private observer: IntersectionObserver | null = null;
  private isProgrammaticScroll = false;
  private scrollTimeout: any = null;

  ngOnInit() {
    // Auto-scroll on initial load if pathname matches a section
    const path = window.location.pathname.replace(/^\//, '');
    if (path && ['about', 'services', 'why-choose-us', 'contact'].includes(path)) {
      setTimeout(() => {
        const element = document.getElementById(path);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          this.activeSection.set(path);
        }
      }, 500);
    }

    // Set up IntersectionObserver for dynamic active section detection
    setTimeout(() => {
      this.initIntersectionObserver();
    }, 600);
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
    if (this.scrollTimeout) {
      clearTimeout(this.scrollTimeout);
    }
  }

  initIntersectionObserver() {
    const sections = ['home', 'about', 'services', 'why-choose-us', 'contact'];
    
    // We use a rootMargin that focuses on a window near the top/middle of the viewport.
    const options = {
      root: null,
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    };

    this.observer = new IntersectionObserver((entries) => {
      // Ignore intersection events triggered during smooth programmatic scrolling
      if (this.isProgrammaticScroll) return;

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          if (this.activeSection() !== sectionId) {
            this.activeSection.set(sectionId);
            const path = sectionId === 'home' ? '/' : '/' + sectionId;
            window.history.replaceState(null, '', path);
          }
        }
      });
    }, options);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        this.observer?.observe(element);
      }
    });
  }

  toggleMenu() {
    this.isMenuOpen.update(val => !val);
  }

  closeMenu() {
    this.isMenuOpen.set(false);
  }

  scrollToSection(sectionId: string) {
    this.closeMenu();
    
    // Trigger custom event to let other parts know we are doing programmatic scroll
    window.dispatchEvent(new CustomEvent('programmatic-scroll-start', { detail: { targetSection: sectionId } }));

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    const path = sectionId === 'home' ? '/' : '/' + sectionId;
    window.history.pushState(null, '', path);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    // Add scrolled class if page is scrolled down (highly optimized, no offset calculations)
    this.isScrolled.set(window.scrollY > 50);
  }

  @HostListener('window:programmatic-scroll-start', ['$event'])
  onProgrammaticScrollStart(event: any) {
    this.isProgrammaticScroll = true;
    if (event.detail && event.detail.targetSection) {
      this.activeSection.set(event.detail.targetSection);
    }
    if (this.scrollTimeout) {
      clearTimeout(this.scrollTimeout);
    }
    this.scrollTimeout = setTimeout(() => {
      this.isProgrammaticScroll = false;
    }, 1000); // 1 second buffer for smooth scrolling to complete
  }

  @HostListener('window:popstate', [])
  onPopState() {
    const path = window.location.pathname.replace(/^\//, '');
    const section = path || 'home';
    if (['home', 'about', 'services', 'why-choose-us', 'contact'].includes(section)) {
      window.dispatchEvent(new CustomEvent('programmatic-scroll-start', { detail: { targetSection: section } }));
      const element = document.getElementById(section);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
}
