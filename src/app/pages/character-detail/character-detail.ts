import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CHARACTERS } from '../../data/characters.data';


@Component({
  selector: 'app-character-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './character-detail.html',
  styleUrl: './character-detail.scss',
})
export class CharacterDetailComponent implements OnInit {

  slug = '';
  character: any;

  constructor(
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    const slug =
      this.route.snapshot.paramMap.get('slug');

    this.character =
      CHARACTERS.find(c => c.slug === slug);

    console.log(this.character);
  }

}
