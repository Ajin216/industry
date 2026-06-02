import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.css'
})
export class ServicesComponent {
  servicesList = [
    {
      name: 'Structural Metal Fabricators',
      desc: 'Expert engineering, assembly, and field erection of robust, heavy-duty structural steel skeletons. We craft high-capacity I-beams, metal columns, heavy roof trusses, and safety bracing systems. Perfect for building high-load industrial warehouses, multi-story commercial offices, and rigid factories across Kerala.',
      icon: 'fa-solid fa-building-shield',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Bespoke Metal Solutions',
      desc: 'Premium, custom-crafted architectural steel structures built to showcase elegant geometry. We design and manufacture stunning modern metal staircase railings, decorative cladding sheets, custom security gates, and aesthetic metal panels. Engineered to bring unique design blueprints and high-fashion spaces to life.',
      icon: 'fa-solid fa-palette',
      image: 'https://images.unsplash.com/photo-1563784462386-044fd95e9852?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Custom Fabrication Solutions',
      desc: 'High-precision, built-to-order steel solutions tailored exactly to specialized industrial blueprints. We specialize in custom machine guards, access walkways, industrial hoppers, steel chutes, and robust heavy-equipment frames. Every component undergoes rigorous physics testing to guarantee extreme accuracy.',
      icon: 'fa-solid fa-sliders',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Industrial Metal Builders',
      desc: 'Turnkey large-scale industrial building fabrications including automated factory shells, agricultural sheds, warehouse structural layouts, and high-performance metal roofing networks. Built with superior corrosion-resistant alloys that endure harsh coastal climates and monsoon weather patterns.',
      icon: 'fa-solid fa-industry',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Metal Component Production',
      desc: 'High-throughput, fine-tolerance hardware production and batch component manufacturing. Utilizing modern CNC lathes, heavy hydraulic presses, and automated drills to deliver hundreds of metallic sub-assemblies, steel bracketry, custom mounts, and custom industrial fittings daily.',
      icon: 'fa-solid fa-gears',
      image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Metal Engineering & Fabrication',
      desc: 'Comprehensive physics modeling and detail engineering coupled with heavy steel raw processing. We bridge the gap between architectural concept drawings and mechanical execution, optimizing material thicknesses, load physics, wind tolerances, and anchor system specifications.',
      icon: 'fa-solid fa-compass-drafting',
      image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Metal Manufacturing Specialists',
      desc: 'Leading manufacturing operations specializing in heavy iron, carbon steel, stainless steel, and alloy processing. We operate advanced guillotine shears, metal-bending folding brakes, high-tonnage stamping, and complex mechanical punch tools to deliver top-grade products.',
      icon: 'fa-solid fa-screwdriver-wrench',
      image: 'https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Metallic Construction Experts',
      desc: 'On-site structural welding, certified steel rigging, framing adjustments, and field erection. Our highly skilled field crew handles precise laser alignments, heavy frame bolting, on-site structural adjustments, and critical building supports, ensuring absolute architectural safety.',
      icon: 'fa-solid fa-trowel-bricks',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Sheet Metal Workers',
      desc: 'Advanced thin-to-medium gauge sheet metal processing, shearing, bending, stamping, and customized punching. We build bespoke ventilation duct networks, steel machine cabinets, heavy-duty electronics enclosures, metallic tool chests, and architectural flashing panels.',
      icon: 'fa-solid fa-sheet-plastic',
      image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Assembly Services',
      desc: 'Comprehensive industrial assembly, mechanical bolting, joining, and structural riveting services. We execute complex multi-part configurations in-house, delivering pre-assembled heavy metallic sections that dramatically lower on-site labor costs and quicken construction timelines.',
      icon: 'fa-solid fa-puzzle-piece',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Welding Job Works',
      desc: 'Certified premium-grade structural MIG, TIG, Spot, and high-penetration Arc welding services. We specialize in joining high-carbon steel, alloyed tubes, heavy structural plates, and pressure vessels, ensuring ultra-strong weld seams and gorgeous visual finishes.',
      icon: 'fa-solid fa-fire',
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80'
    }
  ];

  scrollToContact() {
    // Notify the navbar to prevent active section scroll detection during programmatic jump
    window.dispatchEvent(new CustomEvent('programmatic-scroll-start', { detail: { targetSection: 'contact' } }));

    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    window.history.pushState(null, '', '/contact');
  }
}
