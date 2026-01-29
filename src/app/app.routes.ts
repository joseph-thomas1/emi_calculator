import { Routes } from '@angular/router';

import { Landing } from './landing/landing';
import { RegisterComponent } from './register/register';
import { LoginComponent } from './login/login';
import { EmiCalculatorComponent } from './emi-calculator/emi-calculator';

export const routes: Routes = [
  { path: '', component: Landing },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  { path: 'emi', component: EmiCalculatorComponent }
];
