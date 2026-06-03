import { Component, ElementRef, afterNextRender } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './services.html'
})
export class ServicesComponent {
  constructor(private el: ElementRef) {
    afterNextRender(() => {
      console.log('afterNextRender fired, finding items...');
      const items = this.el.nativeElement.querySelectorAll('.reveal-on-scroll');
      console.log(`Found ${items.length} items to reveal.`);

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            console.log('Item intersection change:', entry.target, 'isIntersecting:', entry.isIntersecting);
            if (entry.isIntersecting) {
              const target = entry.target;
              target.classList.add('reveal-active');
              observer.unobserve(target);
            }
          });
        },
        {
          threshold: 0.05,
          rootMargin: '0px'
        }
      );

      items.forEach((item: Element) => observer.observe(item));
    });
  }

  servicesList = [
    {
      name: 'Structural Metal Fabricators',
      desc: 'Expert engineering, assembly, and field erection of robust, heavy-duty structural steel skeletons. We craft high-capacity I-beams, metal columns, heavy roof trusses, and safety bracing systems. Perfect for building high-load industrial warehouses, multi-story commercial offices, and rigid factories across Kerala. Our structural fabrications are engineered using high-grade carbon steel, meticulously welded by certified technicians, and inspected for tensile strength to meet the most stringent safety standards. We manage the entire lifecycle from blueprint analysis to on-site assembly, ensuring structural integrity and longevity under high load conditions.',
      icon: 'fa-solid fa-building-shield',
      image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Bespoke Metal Solutions',
      desc: 'Premium, custom-crafted architectural steel structures built to showcase elegant geometry. We design and manufacture stunning modern metal staircase railings, decorative cladding sheets, custom security gates, and aesthetic metal panels. Engineered to bring unique design blueprints and high-fashion spaces to life. Our team utilizes advanced metal-working techniques to shape stainless steel, brass, and aluminum into flawless architectural features. Each project is treated as a work of art, combining aesthetic refinement with functional durability. We collaborate closely with architects and interior designers to deliver customized metal features that elevate modern properties.',
      icon: 'fa-solid fa-palette',
      image: 'https://images.unsplash.com/photo-1563784462386-044fd95e9852?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Custom Fabrication Solutions',
      desc: 'High-precision, built-to-order steel solutions tailored exactly to specialized industrial blueprints. We specialize in custom machine guards, access walkways, industrial hoppers, steel chutes, and robust heavy-equipment frames. Every component undergoes rigorous physics testing to guarantee extreme accuracy. We work with diverse metals including carbon steel, galvanized steel, and high-alloy stainless steel to suit various environmental demands. By employing advanced manufacturing systems, we can fabricate components to extremely tight tolerances, ensuring seamless integration into your existing industrial setups and machinery.',
      icon: 'fa-solid fa-sliders',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Industrial Metal Builders',
      desc: 'Turnkey large-scale industrial building fabrications including automated factory shells, agricultural sheds, warehouse structural layouts, and high-performance metal roofing networks. Built with superior corrosion-resistant alloys that endure harsh coastal climates and monsoon weather patterns. Our structures feature optimized structural layouts that maximize usable floor space and enhance operational workflow efficiency. We integrate premium insulation, ventilation, and rainwater management systems directly into our designs, providing a complete industrial solution built to last for decades.',
      icon: 'fa-solid fa-industry',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Metal Component Production',
      desc: 'High-throughput, fine-tolerance hardware production and batch component manufacturing. Utilizing modern CNC lathes, heavy hydraulic presses, and automated drills to deliver hundreds of metallic sub-assemblies, steel bracketry, custom mounts, and custom industrial fittings daily. We employ strict quality control protocols at every stage of production, measuring dimensions down to the micron. Our automated production line is designed for rapid turnaround, allowing us to supply large-scale infrastructure projects and manufacturing facilities with consistent, defect-free components on demand.',
      icon: 'fa-solid fa-gears',
      image: 'https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Metal Engineering & Fabrication',
      desc: 'Comprehensive physics modeling and detail engineering coupled with heavy steel raw processing. We bridge the gap between architectural concept drawings and mechanical execution, optimizing material thicknesses, load physics, wind tolerances, and anchor system specifications. Using state-of-the-art CAD/CAM software, our engineers perform finite element analysis to simulate stress and strain before production begins. This guarantees that every custom fabrication performs reliably under real-world conditions, reducing material waste and optimizing manufacturing costs.',
      icon: 'fa-solid fa-compass-drafting',
      image: 'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Metal Manufacturing Specialists',
      desc: 'Leading manufacturing operations specializing in heavy iron, carbon steel, stainless steel, and alloy processing. We operate advanced guillotine shears, metal-bending folding brakes, high-tonnage stamping, and complex mechanical punch tools to deliver top-grade products. Our shop is equipped with heavy machinery capable of processing metal sheets and plates of varying thicknesses. Whether bending structural channels or stamping complex brackets, our skilled operators ensure clean cuts and precise bends that adhere strictly to your project specifications.',
      icon: 'fa-solid fa-screwdriver-wrench',
      image: 'https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Metallic Construction Experts',
      desc: 'On-site structural welding, certified steel rigging, framing adjustments, and field erection. Our highly skilled field crew handles precise laser alignments, heavy frame bolting, on-site structural adjustments, and critical building supports, ensuring absolute architectural safety. We are fully equipped with mobile welding rigs and heavy lifting machinery to execute complex field installations. Safety is our top priority, and our team adheres to strict construction safety codes while maintaining rapid deployment schedules to keep your project on track.',
      icon: 'fa-solid fa-trowel-bricks',
      image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Sheet Metal Workers',
      desc: 'Advanced thin-to-medium gauge sheet metal processing, shearing, bending, stamping, and customized punching. We build bespoke ventilation duct networks, steel machine cabinets, heavy-duty electronics enclosures, metallic tool chests, and architectural flashing panels. We utilize high-precision turret punch presses and CNC press brakes to achieve clean lines and exact dimensions. Our sheet metal products are finished with corrosion-resistant coatings or powder finishes, providing a sleek, professional look that stands up to heavy daily use.',
      icon: 'fa-solid fa-sheet-plastic',
      image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Assembly Services',
      desc: 'Comprehensive industrial assembly, mechanical bolting, joining, and structural riveting services. We execute complex multi-part configurations in-house, delivering pre-assembled heavy metallic sections that dramatically lower on-site labor costs and quicken construction timelines. Our facility features dedicated assembly bays where components are aligned, fastened, and tested for fit and functionality. By delivering pre-fabricated modules, we help minimize on-site installation time and reduce potential errors associated with field-assembly of intricate metal frameworks.',
      icon: 'fa-solid fa-puzzle-piece',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=600&q=80'
    },
    {
      name: 'Welding Job Works',
      desc: 'Certified premium-grade structural MIG, TIG, Spot, and high-penetration Arc welding services. We specialize in joining high-carbon steel, alloyed tubes, heavy structural plates, and pressure vessels, ensuring ultra-strong weld seams and gorgeous visual finishes. Our welders hold certifications for structural and pressure welding, working with meticulous precision to eliminate porosity and stress points. We employ non-destructive testing methods to verify weld integrity, ensuring that each joint can withstand severe operational stress and environmental factors.',
      icon: 'fa-solid fa-fire',
      image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80'
    }
  ];
}

