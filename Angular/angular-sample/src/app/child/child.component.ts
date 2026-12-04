import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.scss',
  standalone: true,
})
export class ChildComponent {
  @Input() name = '';
  age = 24;

  constructor() {
    console.log('name is' + this.name);
    console.log('age is' + this.age);
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('ngOnChanges called');
    console.log(changes['name'].currentValue);
    console.log(changes['name'].previousValue);
    console.log(changes['name'].firstChange);
  }
}
