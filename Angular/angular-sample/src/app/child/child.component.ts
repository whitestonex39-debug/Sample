import { Component, SimpleChanges, AfterContentInit } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.scss',
  standalone: true,
})
export class ChildComponent implements AfterContentInit {
  ngAfterContentInit(): void {
    console.log('ngAfterContentInit called');
  }
}
