import { Component, OnInit } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Component({
  selector: 'my-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  focused$ = new BehaviorSubject<string>('none');

  onFocusWithin(value): void {
    const name = value.tagName ? value.tagName : 'null';
    this.focused$.next(name);
  }
}
