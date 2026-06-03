import { Component, OnInit, OnDestroy, AfterViewInit, inject, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  private platformId = inject(PLATFORM_ID);

  heroSlides = [
    { type: 'image', src: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1920&q=80' },
    { type: 'video', src: '/videos/5846319-hd_1920_1080_25fps.mp4' },
    { type: 'image', src: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1920&q=80' },
    { type: 'video', src: '/videos/12203717_1920_1080_60fps.mp4' }
  ];

  currentImageIndex = 0;
  private intervalId: any;
  private observer: IntersectionObserver | null = null;

  services = [
    {
      title: 'Structural Metal Fabricators',
      icon: 'fa-solid fa-building-shield',
      desc: 'We engineer and fabricate heavy-duty structural steel frames, columns, and trusses to support high-load commercial and industrial facilities. Our advanced fabrication process ensures that every beam is crafted to exact mechanical drawings for maximum durability and safety.',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Bespoke Metal Solutions',
      icon: 'fa-solid fa-palette',
      desc: 'We specialize in custom architectural metalwork designed to elevate the aesthetic and functional standards of modern buildings. From ornate railings and custom gates to decorative metal cladding, we transform bespoke concepts into precise physical forms.',
      image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Industrial Metal Builders',
      icon: 'fa-solid fa-industry',
      desc: 'Our team delivers comprehensive metal building solutions including pre-engineered buildings, factory shells, and large-scale warehouses. We coordinate every phase of assembly and erection using corrosion-resistant materials engineered for harsh tropical environments.',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Metal Engineering & Fabrication',
      icon: 'fa-solid fa-compass-drafting',
      desc: 'Combining advanced computational modeling with premium manufacturing techniques, we convert architectural blueprints into robust structural components. Our rigorous engineering checks optimize load distribution, thickness parameters, and long-term wind resistance.',
      image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Sheet Metal Workers',
      icon: 'fa-solid fa-sheet-plastic',
      desc: 'We provide high-precision sheet metal processing, shearing, bending, and punching for industrial enclosures, ducting, and cabinetry. Using state-of-the-art CNC technology, we deliver complex component assemblies with tight tolerances and exceptional surface quality.',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80'
    },
    {
      title: 'Welding Job Works',
      icon: 'fa-solid fa-fire',
      desc: 'Our certified welding technicians deliver MIG, TIG, and ARC welding services for critical structural connections and heavy machinery repair. We adhere to stringent international welding codes to guarantee flawless seams, high load capacities, and structural integrity.',
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80'
    }
  ];

  testimonials = [
    {
      quote: 'P V R Metals has been our structural partner for over 5 years. Their adherence to millimeter-level tolerances and rigorous QC standards on heavy-duty I-beams is unparalleled in Kerala.',
      author: 'Devasya Kurian',
      role: 'Lead Project Manager, Skyline Infrastructures'
    },
    {
      quote: 'For our large-scale warehouse projects, on-time delivery of steel frames is absolutely critical. P V R Metals consistently delivers ahead of schedule, with flawless weld seams and certified materials.',
      author: 'Ramanathan K.',
      role: 'Operations Director, Apex Logistics Parks'
    },
    {
      quote: 'Their bespoke architectural steel fabrication brought our complex design concepts to life. The structural integrity of the custom staircases and cladding sheets exceeded all safety expectations.',
      author: 'Ar. Sneha Mathew',
      role: 'Principal Architect, Studio Linea'
    }
  ];

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.startCarousel();
    }
  }

  ngAfterViewInit() {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.initIntersectionObserver();
      }, 250);
    }
  }

  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private startCarousel() {
    this.intervalId = setInterval(() => {
      this.currentImageIndex = (this.currentImageIndex + 1) % this.heroSlides.length;
    }, 5000);
  }

  private initIntersectionObserver() {
    const cards = document.querySelectorAll('.animate-on-scroll');
    const options = {
      root: null,
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    this.observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, options);

    cards.forEach(card => {
      if (this.observer) {
        this.observer.observe(card);
      }
    });
  }
}
