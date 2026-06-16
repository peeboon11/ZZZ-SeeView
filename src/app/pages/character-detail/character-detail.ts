import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Character, CharacterService } from '../../services/character';

@Component({
  selector: 'app-character-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './character-detail.html',
  styleUrl: './character-detail.scss',
})
export class CharacterDetailComponent implements OnInit {
  character?: Character;

  constructor(
    private route: ActivatedRoute,
    private characterService: CharacterService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');

    if (!slug) return;

    this.characterService.getCharacterBySlug(slug).subscribe({
      next: (data) => {
        console.log('DETAIL DATA:', data);
        this.character = data;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('DETAIL API ERROR:', error);
      },
    });
  }
}
