import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Character, CharacterService } from '../../services/character';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-characters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './characters.html',
  styleUrl: './characters.scss',
})
export class CharactersComponent implements OnInit {
  searchText = '';
  selectedElement = '';

  characters: Character[] = [];

  constructor(
    private characterService: CharacterService,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.characterService.getCharacters().subscribe({
      next: (data) => {
        this.characters = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('API ERROR', error);
      },
    });
  }

  filterElement(element: string): void {
    this.selectedElement = this.selectedElement === element ? '' : element;
  }

  openCharacter(character: Character): void {
    this.router.navigate(['/characters', character.slug]);
  }

  get filteredCharacters(): Character[] {
    const keyword = this.searchText.trim().toLowerCase();

    return this.characters.filter((character) => {
      const name = character.name?.toLowerCase() || '';
      const element = character.element?.toLowerCase() || '';
      const role = character.role?.toLowerCase() || '';

      const matchSearch =
        !keyword ||
        name.includes(keyword) ||
        element.includes(keyword) ||
        role.includes(keyword);

      const matchElement =
        !this.selectedElement ||
        element === this.selectedElement;

      return matchSearch && matchElement;
    });
  }
}
