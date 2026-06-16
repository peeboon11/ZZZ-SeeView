import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';


type CharacterRank = 'S' | 'A';

interface Character {
  name: string;
  image: string;
  slug: string;
  element: 'ice' | 'fire' | 'electric' | 'physical' | 'ether';
  elementIcon: string;

  role: 'attack' | 'support' | 'stun';
  roleIcon: string;

  rank: CharacterRank;
}



@Component({
  selector: 'app-characters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './characters.html',
  styleUrl: './characters.scss',
})
export class CharactersComponent {
  searchText = '';
  selectedElement = '';

  characters: Character[] = [
    {
      name: 'Jane',
      slug: 'jane',
      image: 'assets/characters/Jane Doe.png',
      element: 'physical',
      elementIcon: '/assets/icons/Physical.png',
      role: 'attack',
      roleIcon: '/assets/icons/Attack.png',
      rank: 'S',
    },
    {
      name: 'Nekomata',
      slug: 'nekomata',
      image: 'assets/characters/Nekomiya Mana.png',
      element: 'physical',
      elementIcon: '/assets/icons/Physical.png',
      role: 'attack',
      roleIcon: '/assets/icons/Attack.png',
      rank: 'S',
    },
    {
      name: 'Rina',
      slug: 'rina',
      image: 'assets/characters/Alexandrina Sebastiane (Rina).png',
      element: 'electric',
      elementIcon: '/assets/icons/Electric.png',
      role: 'support',
      roleIcon: '/assets/icons/Support.png',
      rank: 'S',
    },
    {
      name: 'Ellen Joe',
      slug: 'ellen-joe',
      image: 'assets/characters/Ellen Joe_Original Outfit - Ellen Scissorhands.png',
      element: 'ice',
      elementIcon: '/assets/icons/Ice.png',
      role: 'attack',
      roleIcon: '/assets/icons/Attack.png',
      rank: 'S',
    },
    {
      name: 'Anby',
      slug: 'anby',
      image: 'assets/characters/Anby Demara.png',
      element: 'electric',
      elementIcon: '/assets/icons/Electric.png',
      role: 'stun',
      roleIcon: '/assets/icons/Stun.png',
      rank: 'A',
    },
    {
      name: 'Anton',
      slug: 'anton',
      image: 'assets/characters/Anton Ivanov.png',
      element: 'electric',
      elementIcon: '/assets/icons/Electric.png',
      role: 'attack',
      roleIcon: '/assets/icons/Attack.png',
      rank: 'A',
    },
    {
      name: 'Miyabi',
      slug: 'miyabi',
      image: 'assets/characters/Hoshimi Miyabi.png',
      element: 'ice',
      elementIcon: '/assets/icons/Ice.png',
      role: 'attack',
      roleIcon: '/assets/icons/Attack.png',
      rank: 'S',
    },
  ];

  filterElement(element: string) {
    this.selectedElement = this.selectedElement === element ? '' : element;
  }

  get filteredCharacters(): Character[] {
    const keyword = this.searchText.trim().toLowerCase();

    return this.characters.filter((character) => {
      const matchSearch =
        !keyword ||
        character.name.toLowerCase().includes(keyword) ||
        character.element.toLowerCase().includes(keyword) ||
        character.role.toLowerCase().includes(keyword);

      const matchElement =
        !this.selectedElement ||
        character.element === this.selectedElement;

      return matchSearch && matchElement;
    });
  }


  constructor(private router: Router) { }

  openCharacter(character: Character) {
    this.router.navigate([
      '/characters',
      character.slug
    ]);
  }
}
