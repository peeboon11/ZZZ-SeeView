import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./section-one/section-one')
        .then(m => m.SectionOne)
  },
  {
    path: 'characters',
    loadComponent: () =>
      import('./pages/characters/characters')
        .then(m => m.CharactersComponent)
  },
  {
    path: 'characters/:slug',
    loadComponent: () =>
      import('./pages/character-detail/character-detail')
        .then(m => m.CharacterDetailComponent)
  }
];
