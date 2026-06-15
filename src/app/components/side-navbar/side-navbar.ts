import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-side-navbar',
imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-navbar.html',
  styleUrl: './side-navbar.scss',
})
export class SideNavbar {}
