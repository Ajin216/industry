import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html'
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  isSubmitted = signal(false);

  onSubmit(form?: any) {
    // Process form inputs - visual confirmation for brutalist form
    if (this.formData.name && this.formData.phone) {
      console.log('Contact form submitted:', this.formData);
      this.isSubmitted.set(true);
      // Reset form fields after delay
      setTimeout(() => {
        if (form) {
          form.resetForm();
        } else {
          this.formData = {
            name: '',
            email: '',
            phone: '',
            subject: '',
            message: ''
          };
        }
        this.isSubmitted.set(false);
      }, 5000);
    }
  }
}
