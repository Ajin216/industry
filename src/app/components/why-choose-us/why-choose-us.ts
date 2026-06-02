import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-why-choose-us',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './why-choose-us.html',
  styleUrl: './why-choose-us.css'
})
export class WhyChooseUsComponent {
  reasons = [
    {
      title: 'Experienced Team',
      desc: 'With over a decade of fabrication success in Kerala, our certified welders and veteran engineers tackle high-complexity specifications seamlessly.',
      icon: 'fa-solid fa-people-group'
    },
    {
      title: 'Precision Engineering',
      desc: 'Adhering to strict dimensional blueprints and fine tolerances to guarantee absolute structural integrity and perfect alignments.',
      icon: 'fa-solid fa-circle-dot'
    },
    {
      title: 'Advanced Equipment',
      desc: 'Employing modern heavy machinery for high-precision bending, shearing, punching, plasma-arc profiling, and robust MIG/TIG welding operations.',
      icon: 'fa-solid fa-gears'
    },
    {
      title: 'Quality Assurance',
      desc: 'Meticulous micro-testing of weld joints, raw material certifications, and precise finish inspections to maintain premium industrial standards.',
      icon: 'fa-solid fa-medal'
    },
    {
      title: 'On-Time Delivery',
      desc: 'Highly optimized production planning and robust material pipelines guarantee that we hit client milestones on-time, every time.',
      icon: 'fa-solid fa-clock'
    },
    {
      title: 'Competitive Pricing',
      desc: 'Maximum structural value for your project budget achieved through intelligent materials sourcing and efficient industrial waste reduction.',
      icon: 'fa-solid fa-tags'
    }
  ];
}
