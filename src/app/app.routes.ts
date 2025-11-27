import { Routes } from '@angular/router';
import { MenueComponent } from './menue/menue.component';
import { ErrorComponent } from './error/error.component';
import { CartComponent } from './cart/cart.component';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [

 {
   path: "", redirectTo : "menu", pathMatch : "full"
  
 },

 {
  path : "menu",
  component : MenueComponent
 },
  {
  path : "cart",
  component : CartComponent,
  canActivate : [authGuard]
 },
  {
  path : "register",
  component : RegisterComponent
 },
  {
  path : "login",
  component : LoginComponent
 },

 
 {
  path: "**",
  component : ErrorComponent
 }
];
