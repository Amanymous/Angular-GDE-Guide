import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/auth/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private authService = inject(AuthService);

  email: string = '';
  password: string = '';
  errorMessage: string = '';

  onSubmit() {
    const isUser = this.authService.login(this.email, this.password);
    if (isUser) {
      this.errorMessage = '';
      this.authService.navigateByUrl('/dashboard');
    } else {
      this.errorMessage = 'Invalid email or password. Please try again';
    }
  }
}
