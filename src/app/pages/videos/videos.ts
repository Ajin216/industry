import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-videos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './videos.html'
})
export class VideosComponent {
  videosList = [
    {
      title: 'CNC Fiber Laser Cutting Technology',
      desc: 'Watch our automated fiber laser cutting system slice through heavy-gauge steel plates with micrometric accuracy. This process ensures perfectly clean edges and flawless compliance with CAD engineering designs.',
      url: 'videos/5846319-hd_1920_1080_25fps.mp4'
    },
    {
      title: 'Heavy Sheet Metal Bending & Press Brake Operation',
      desc: 'Witness our high-tonnage hydraulic press brakes forming custom structural channels and complex sheet metal geometries. Precise angle controls ensure consistent repeatability for high-volume B2B orders.',
      url: 'videos/12203717_1920_1080_60fps.mp4'
    },
    {
      title: 'High-Capacity Robotic & MIG Welding Station',
      desc: 'A demonstration of our advanced welding bay. Experienced, certified MIG welders join heavy-duty structural steel plates, securing robust I-beams and load-bearing columns built for architectural framing.',
      url: 'videos/5055608-uhd_3840_2160_25fps.mp4'
    },
    {
      title: 'Pre-Assembly Structural Frame Audits',
      desc: 'Before dispatching from our Velimukku plant, our quality control team performs rigorous alignment checks and physical pre-assembly audits. This ensures quick, seamless installation on South India\'s commercial job sites.',
      url: 'videos/12840131_3840_2160_24fps.mp4'
    }
  ];
}
