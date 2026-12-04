import { Component, DoCheck } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ParentComponent } from './parent/parent.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ParentComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  standalone: true,
})
export class App implements DoCheck {
  count = 0;

  ngDoCheck(): void {
    console.log('ngDoCheck called');
  }

  incrementCount() {
    this.count++;
  }
}
