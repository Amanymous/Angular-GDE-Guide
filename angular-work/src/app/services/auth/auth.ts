import { inject, Injectable } from '@angular/core';
import { User } from '../../model/user';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private router = inject(Router);

  private users: User[] = [
    {
      id: 1,
      email: 'manager@example.com',
      password: 'pass123',
      role: 'manager',
    },
    {
      id: 2,
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin',
    },
    {
      id: 3,
      email: 'user@example.com',
      password: 'user123',
      role: 'user',
    },
  ];
  currentUser: User | null = null;

  login(email: string, password: string): boolean {
    let user = this.users.find(function (value) {
      return value.email === email && value.password === password;
    });
    if (user) {
      this.currentUser = user;
      localStorage.setItem('currentUser', JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem('currentUser');
    this.navigateByUrl('/login');
  }

  getCurrentUser(): User | null {
    if (!this.currentUser) {
      const user = localStorage.getItem('currentUser');
      if (user) {
        this.currentUser = JSON.parse(user) as User;
      }
      return this.currentUser;
    }
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    return !!this.getCurrentUser();
  }

  hasRole(role: 'manager' | 'admin' | 'user'): boolean {
    return this.getCurrentUser()?.role === role;
  }

  navigateByUrl(url: string) {
    this.router.navigateByUrl(url, { replaceUrl: true });
  }
}
