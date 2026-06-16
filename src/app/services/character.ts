import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Character {
  slug: string;
  name: string;
  fullName: string;
  image: string;
  rank: string;
  rankIcon: string;
  element: string;
  elementIcon: string;
  role: string;
  roleIcon: string;
  stats: any;
}

@Injectable({
  providedIn: 'root',
})
export class CharacterService {
  private readonly apiUrl = 'http://localhost:3001/characters';

  constructor(private http: HttpClient) {}

  getCharacters(): Observable<Character[]> {
    return this.http.get<Character[]>(this.apiUrl);
  }

  getCharacterBySlug(slug: string): Observable<Character> {
    return this.http.get<Character>(`${this.apiUrl}/${slug}`);
  }
}
