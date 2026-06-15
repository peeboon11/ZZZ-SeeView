import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SideNavbar } from "./components/side-navbar/side-navbar";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SideNavbar],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('ZZZ-SeeView');
}
