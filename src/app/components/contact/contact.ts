import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class ContactComponent {
  contactForm: FormGroup;
  isSubmitted = signal(false);

  services = [
    'Structural Metal Fabricators',
    'Bespoke Metal Solutions',
    'Custom Fabrication Solutions',
    'Industrial Metal Builders',
    'Metal Component Production',
    'Metal Engineering & Fabrication',
    'Metal Manufacturing Specialists',
    'Metallic Construction Experts',
    'Sheet Metal Workers',
    'Assembly Services',
    'Welding Job Works'
  ];

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      name: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.pattern(/^[a-zA-Z][a-zA-Z\s\-.']*$/)
      ]],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]{10,15}$/)]],
      email: ['', [Validators.required, Validators.email]],
      service: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      console.log('Quote Request Submitted:', this.contactForm.value);
      this.isSubmitted.set(true);
      
      // Auto reset success screen after 6 seconds
      setTimeout(() => {
        this.isSubmitted.set(false);
        this.contactForm.reset();
      }, 6000);
    } else {
      // Mark all controls as touched to trigger validation displays
      Object.keys(this.contactForm.controls).forEach(key => {
        const control = this.contactForm.get(key);
        control?.markAsTouched();
      });
    }
  }

  // Helper validators checking
  isFieldInvalid(fieldName: string): boolean {
    const control = this.contactForm.get(fieldName);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }
}
