import { Component } from '@angular/core';
import { BoxAbout } from '../box-about/box-about';

@Component({
  selector: 'app-section-one',
  imports: [BoxAbout],
  templateUrl: './section-one.html',
  styleUrl: './section-one.scss',
})
export class SectionOne {}
