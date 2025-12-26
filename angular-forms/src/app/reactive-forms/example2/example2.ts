import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { delay, of } from 'rxjs';

@Component({
  selector: 'app-example2',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './example2.html',
  styleUrl: './example2.css',
})
export class Example2 {
  private formBuilder = inject(FormBuilder);
  registerForm = signal<FormGroup | null>(null);

  constructor() {
    this.initForm();
  }

  initForm() {
    const registerForm = this.formBuilder.group({
      // personal details
      personal: this.formBuilder.group({
        username: [
          '',
          [Validators.required, Validators.minLength(3)], // sync validators
          this.usernameValidator.bind(this), // async validators
        ],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(8)]],
      }),
      // address details
      address: this.formBuilder.group({
        street: ['', Validators.required],
        city: ['', Validators.required],
        zipCode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      }),

      // dynamic phone numbers
      phoneNumbers: this.formBuilder.array([]),
      // terms and conditions
      terms: [false, Validators.requiredTrue],
    });
    this.registerForm.set(registerForm);
  }

  get phoneNumbers(): FormArray {
    return this.registerForm()?.get('phoneNumbers') as FormArray;
  }

  removePhoneNumber(index: number) {
    this.phoneNumbers.removeAt(index);
  }

  // custom async validator for username
  usernameValidator(control: AbstractControl) {
    const forbiddenUsername = ['admin', 'user', 'test'];
    const checkUsername = forbiddenUsername.includes(
      control.value.toLowerCase()
    )
      ? { userNameTaken: true }
      : null;
    console.log(checkUsername);

    return of(checkUsername).pipe(delay(1000)); // delay from server
  }

  addPhoneNumber() {
    this.phoneNumbers.push(
      this.formBuilder.group({
        number: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
        type: ['home', Validators.required],
      })
    );
    console.log(this.phoneNumbers.controls);
  }

  onSubmit() {
    if (this.registerForm()?.invalid) {
      this.registerForm()?.markAsTouched();
      return;
    }
    console.log(this.registerForm()?.value);
  }
}
