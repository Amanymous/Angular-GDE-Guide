import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-example1',
  imports: [FormsModule],
  templateUrl: './example1.html',
  styleUrl: './example1.css',
})
export class Example1 {
  user = { name: '', email: '' };

  onSubmit(form: NgForm) {
    if (form.invalid) {
      console.log('invalid');
      return;
    }
    console.log('Form data:', this.user);
    console.log('Using ngform:', form);
  }
}
