import { Component, signal } from '@angular/core';
import { BackgroundComponent } from './shared/components/background/background';
import { CardComponent } from './shared/components/card/card';

@Component({
  selector: 'app-root',
  imports: [BackgroundComponent, CardComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('DevMatch');
}
