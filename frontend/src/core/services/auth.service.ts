import { Injectable, signal } from '@angular/core';
import { ApiService } from './api.service';
import { User } from '../../shared/models';
import { tap } from 'rxjs/operators';

interface LoginResponse { token: string; user: User; }

const TOKEN_KEY = 'token';
const USER_KEY = 'user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  user = signal<User | null>(JSON.parse(localStorage.getItem(USER_KEY) || 'null'));
  private token: string | null = localStorage.getItem(TOKEN_KEY);

  constructor(private api: ApiService) {}

  isAuthenticated() { return !!this.token; }

  login(email: string, password: string) {
    return this.api.post<LoginResponse>('/auth/login', { email, password }).pipe(
      tap(res => {
        this.token = res.token;
        localStorage.setItem(TOKEN_KEY, res.token);
        localStorage.setItem(USER_KEY, JSON.stringify(res.user));
        this.user.set(res.user);
      })
    );
  }

  logout() {
    this.token = null;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this.user.set(null);
  }

  getToken() { return this.token; }
}
