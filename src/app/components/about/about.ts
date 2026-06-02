import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class AboutComponent {
  features = [
    {
      title: 'Skilled Workforce',
      desc: 'Our team comprises certified welders, skilled design engineers, and assembly specialists with decades of hands-on experience.',
      icon: 'fa-solid fa-users-gear'
    },
    {
      title: 'Modern Techniques',
      desc: 'Leveraging top-tier bending, high-precision plasma cutting, and state-of-the-art welding equipment for premium results.',
      icon: 'fa-solid fa-microchip'
    },
    {
      title: 'Quality Materials',
      desc: 'Sourcing industrial-grade steel and alloys from trusted certified suppliers to guarantee structural durability and safety.',
      icon: 'fa-solid fa-layer-group'
    },
    {
      title: 'Timely Delivery',
      desc: 'Highly structured production pipelines and streamlined project management ensure that we hit all project milestones on-time.',
      icon: 'fa-solid fa-truck-fast'
    }
  ];
}
