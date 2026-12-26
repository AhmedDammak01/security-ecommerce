import { Injectable } from '@angular/core';
import {  Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard  {

  constructor(private router: Router) {
    this.canActivate();
  }

  canActivate(): boolean {
    const role = localStorage.getItem('role');
    if (role === 'admin') {
      return true;
    } else {
      this.router.navigate(['/login']); 
      return false;
    }
  }
}
