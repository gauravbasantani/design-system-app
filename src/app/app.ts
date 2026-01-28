import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { AlertComponent } from './components/alert/alert.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('design-system-app');
}
