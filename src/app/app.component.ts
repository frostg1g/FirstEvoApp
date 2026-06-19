import {
  Component,
} from '@angular/core';
import {ComponentBComponent} from "./component-b/component-b.component";

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [
    ComponentBComponent
  ],
  styleUrl: './app.component.css'
})
export class AppComponent {
  text = "hello"
}
