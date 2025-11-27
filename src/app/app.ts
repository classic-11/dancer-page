import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Header} from './header/header';
import {DancerComponent} from './dancer/dancer';
import {FooterComponent} from './footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, DancerComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('assignment4');
}
