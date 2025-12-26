import { JsonPipe } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-example2',
  imports: [FormsModule, JsonPipe],
  templateUrl: './example2.html',
  styleUrl: './example2.css',
})
export class Example2 {
  user = {
    name: '',
    email: '',
    password: '',
    age: null,
    gender: '',
    terms: false,
  };
  onSubmit(form: NgForm) {
    if (form.invalid) {
      alert('Invalid Form');
      form.control.markAllAsTouched();
      return;
    }
    console.log('Form Submitted:', form.value);
  }

  reset(form: NgForm) {
    form.reset();
  }
}
