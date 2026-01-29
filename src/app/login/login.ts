import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(private router: Router) {}

  login() {
    const storedUser = sessionStorage.getItem('user');

    if (!storedUser) {
      alert('No user found. Please register.');
      return;
    }

    const user = JSON.parse(storedUser);

    if (this.email === user.email && this.password === user.password) {
      sessionStorage.setItem('loggedIn', 'true');
      this.router.navigate(['/emi']);
    } else {
      alert('Invalid credentials');
    }
  }
}
