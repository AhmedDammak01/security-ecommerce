import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap, catchError, throwError } from 'rxjs';

export interface Utilisateur {
  id: number;
  nom: string;
  email: string;
  role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:5294/api/auth';

  constructor(private http: HttpClient) {}

  register(nom: string, email: string, passwordHash: string) {
    return this.http.post<Utilisateur>(`${this.apiUrl}/register`,{nom,email,passwordHash} 
      
      );
  }

  login(email: string, password: string) {
    return this.http.post<any>(`${this.apiUrl}/login`, { email, password }).pipe(
      tap(res => {
        localStorage.setItem('utilisateurId', res.userId);
        localStorage.setItem('nomUtilisateur', res.userName);
        localStorage.setItem('email', res.email);
        localStorage.setItem('role', res.role);
      }),
      catchError(() => throwError(() => new Error('Échec de connexion.')))
    );
  }

  logout() {
    localStorage.clear();
  }

  estConnecte(): boolean {
    return localStorage.getItem('utilisateurId') !== null;
  }

  getUtilisateurConnecte(): Utilisateur | null {
  const id = localStorage.getItem('utilisateurId');
  const nom = localStorage.getItem('nomUtilisateur');
  const email = localStorage.getItem('email');
  const role = localStorage.getItem('role');

  if (id && nom && email && role) {
    const utilisateur: Utilisateur = {
      id: +id,       
      nom: nom,
      email: email,
      role: role
    };
    return utilisateur;
  }

  return null;
}

  getRole(): string {
    return localStorage.getItem('role') || '';
  }
}
