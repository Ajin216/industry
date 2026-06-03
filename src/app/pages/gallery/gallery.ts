import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.html'
})
export class GalleryComponent {
  categories = ['All', 'Structural Frames', 'Custom Fabrication', 'Sheet Metal', 'Welding', 'Bespoke Solutions'];
  selectedCategory = 'All';
  
  isLightboxOpen = false;
  activeProjectIndex = 0;

  projectsList = [
    {
      title: 'Warehouse Structural Skeleton',
      category: 'Structural Frames',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
      gridClass: 'col-span-1 row-span-1 md:col-span-2 md:row-span-2 lg:col-span-2 lg:row-span-2'
    },
    {
      title: 'Precision Hydraulic Machine Guard',
      category: 'Custom Fabrication',
      image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=1200&q=80',
      gridClass: 'col-span-1 row-span-1'
    },
    {
      title: 'Heavy Industry Conveyor Chutes',
      category: 'Custom Fabrication',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
      gridClass: 'col-span-1 row-span-1'
    },
    {
      title: 'Certified Arc Weld Pipelines',
      category: 'Welding',
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80',
      gridClass: 'col-span-1 row-span-1 md:col-span-2 md:row-span-1'
    },
    {
      title: 'Premium Staircase Safety Balustrades',
      category: 'Bespoke Solutions',
      image: 'https://images.unsplash.com/photo-1563784462386-044fd95e9852?auto=format&fit=crop&w=1200&q=80',
      gridClass: 'col-span-1 row-span-1 lg:col-span-2 lg:row-span-2'
    },
    {
      title: 'CNC Precision Engine Mount Brackets',
      category: 'Custom Fabrication',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
      gridClass: 'col-span-1 row-span-1'
    },
    {
      title: 'Commercial Complex Roof Trusses',
      category: 'Structural Frames',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80',
      gridClass: 'col-span-1 row-span-1'
    },
    {
      title: 'Heavy-Duty CNC Machining Mounts',
      category: 'Custom Fabrication',
      image: 'https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=1200&q=80',
      gridClass: 'col-span-1 row-span-1'
    },
    {
      title: 'Custom Steel Pipe Fittings',
      category: 'Welding',
      image: '/steel-pipe-fittings.png',
      gridClass: 'col-span-1 row-span-1'
    },
    {
      title: 'Thin-Gauge Stainless Enclosures',
      category: 'Sheet Metal',
      image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=1200&q=80',
      gridClass: 'col-span-1 row-span-1 md:col-span-2 md:row-span-2'
    },
    {
      title: 'Automated Factory Shell Framing',
      category: 'Structural Frames',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
      gridClass: 'col-span-1 row-span-1'
    },
    {
      title: 'Industrial Ventilation Ducts',
      category: 'Sheet Metal',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80',
      gridClass: 'col-span-1 row-span-1'
    },
    {
      title: 'High-Pressure Gas Pipe Joints',
      category: 'Welding',
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80',
      gridClass: 'col-span-1 row-span-1 md:col-span-2 md:row-span-1'
    }
  ];

  selectCategory(category: string) {
    this.selectedCategory = category;
    this.closeLightbox();
  }

  get filteredProjects() {
    if (this.selectedCategory === 'All') {
      return this.projectsList;
    }
    return this.projectsList.filter(p => p.category === this.selectedCategory);
  }

  openLightbox(index: number) {
    this.activeProjectIndex = index;
    this.isLightboxOpen = true;
  }

  closeLightbox() {
    this.isLightboxOpen = false;
  }

  nextProject(event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    const len = this.filteredProjects.length;
    if (len > 0) {
      this.activeProjectIndex = (this.activeProjectIndex + 1) % len;
    }
  }

  prevProject(event?: Event) {
    if (event) {
      event.stopPropagation();
    }
    const len = this.filteredProjects.length;
    if (len > 0) {
      this.activeProjectIndex = (this.activeProjectIndex - 1 + len) % len;
    }
  }

  @HostListener('document:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent) {
    if (!this.isLightboxOpen) return;
    
    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowRight') {
      this.nextProject();
    } else if (event.key === 'ArrowLeft') {
      this.prevProject();
    }
  }
}
