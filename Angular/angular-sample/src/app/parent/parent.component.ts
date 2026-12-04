import { Component, AfterContentChecked } from '@angular/core';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-parent',
  imports: [ChildComponent],
  templateUrl: './parent.component.html',
  styleUrl: './parent.component.scss',
  standalone: true,
})
export class ParentComponent implements AfterContentChecked {
  count = 0;

  ngAfterContentChecked(): void {
    console.log('ngAfterContentChecked called');
  }
}
