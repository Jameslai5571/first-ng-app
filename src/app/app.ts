import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./component/header/header";
import { Home } from './home/home';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header],
  template: `
    <!-- <h1>Hello, {{ title() }}</h1> -->
    <app-header></app-header>
    <main>
      <!-- <app-home /> -->
       <router-outlet />
    </main>
  `,
  styles: [
    `
      main{
      padding: 16px; 
      }
    `
  ],
})
export class App {
  protected readonly title = signal('first-ng-app');
}
