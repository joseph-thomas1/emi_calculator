import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { Landing } from './landing/landing';
import { RegisterComponent } from './register/register';
import { LoginComponent } from './login/login';
import { EmiCalculatorComponent } from './emi-calculator/emi-calculator';
import { Navbar } from './navbar/navbar';

@NgModule({
  imports: [
    BrowserModule,
    FormsModule
  ]
})
export class AppModule { }
