import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  email = '';
  password = '';
  confirmPassword = '';
  error = '';

  constructor(
    private service: StudentService,
    private router: Router
  ) {}

  register() {
    if (this.password !== this.confirmPassword) {
      this.error = 'Passwords do not match';
      return;
    }

    this.service.register(this.email, this.password).subscribe({
      next: () => {
        console.log('Registration successful, redirecting...');
        this.router.navigate(['/login']);   // ✅ GUARANTEED redirect
      },
      error: (err) => {
        console.error('Registration error:', err);
        this.error = 'Registration failed';
      }
    });
  }

}
