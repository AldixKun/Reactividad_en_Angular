import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ChildComponent } from '../child/child.component';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [RouterLink, RouterOutlet, ChildComponent],
  templateUrl: './main.component.html'
})
export class MainComponent {
  showAsChild = true;
  
  toggleView() {
    this.showAsChild = !this.showAsChild;
  }
}