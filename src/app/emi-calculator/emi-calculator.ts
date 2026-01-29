import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-emi-calculator',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './emi-calculator.html',
  styleUrls: ['./emi-calculator.css']
})
export class EmiCalculatorComponent implements OnInit {

  loanAmount = 0;
  interestRate = 0;
  tenure = 0;
  emi: number | null = null;

  constructor(private router: Router) {}

  ngOnInit() {
    if (sessionStorage.getItem('loggedIn') !== 'true') {
      this.router.navigate(['/login']);
    }
  }

  calculateEMI() {
    const r = this.interestRate / 12 / 100;
    const n = this.tenure;

    this.emi = (this.loanAmount * r * Math.pow(1 + r, n)) /
               (Math.pow(1 + r, n) - 1);
  }

  reset() {
    this.loanAmount = 0;
    this.interestRate = 0;
    this.tenure = 0;
    this.emi = null;
  }
}
