import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type CharacterRank = 'S' | 'A';

interface Character {
  name: string;
  image: string;
  element: string;
  role: string;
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

  characters: Character[] = [
    {
      name: 'Jane',
      image: 'assets/characters/Jane Doe.png',
      element: 'physical',
      role: 'attack',
      rank: 'S',
    },
    {
      name: 'Nekomata',
      image: 'assets/characters/Nekomiya Mana.png',
      element: 'physical',
      role: 'attack',
      rank: 'S',
    },
    {
      name: 'Rina',
      image: 'assets/characters/Alexandrina Sebastiane (Rina).png',
      element: 'electric',
      role: 'support',
      rank: 'S',
    },
    {
      name: 'Ellen Joe',
      image: 'assets/characters/Ellen Joe_Original Outfit - Ellen Scissorhands.png',
      element: 'ice',
      role: 'attack',
      rank: 'S',
    },
    {
      name: 'Anby',
      image: 'assets/characters/Anby Demara.png',
      element: 'electric',
      role: 'stun',
      rank: 'A',
    },
    {
      name: 'Anton',
      image: 'assets/characters/Anton Ivanov.png',
      element: 'electric',
      role: 'attack',
      rank: 'A',
    },
    {
      name: 'Miyabi',
      image: 'assets/characters/Hoshimi Miyabi.png',
      element: 'ice',
      role: 'attack',
      rank: 'S',
    },
  ];

  get filteredCharacters(): Character[] {
    const keyword = this.searchText.trim().toLowerCase();

    if (!keyword) {
      return this.characters;
    }

    return this.characters.filter((character) =>
      character.name.toLowerCase().includes(keyword)
    );
  }
}
