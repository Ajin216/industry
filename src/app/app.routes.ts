import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then(m => m.HomeComponent),
    title: 'P V R Metals | Premium Steel & Metal Fabrication Malappuram'
  },
  {
    path: 'services',
    loadComponent: () => import('./pages/services/services').then(m => m.ServicesComponent),
    title: 'Industrial Services | P V R Metals'
  },
  {
    path: 'gallery',
    loadComponent: () => import('./pages/gallery/gallery').then(m => m.GalleryComponent),
    title: 'Project Portfolio Gallery | P V R Metals'
  },
  {
    path: 'videos',
    loadComponent: () => import('./pages/videos/videos').then(m => m.VideosComponent),
    title: 'Fabrication Process Videos | P V R Metals'
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then(m => m.AboutComponent),
    title: 'Our History & Philosophy | About P V R Metals'
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact').then(m => m.ContactComponent),
    title: 'Request a Quote | Contact P V R Metals'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
