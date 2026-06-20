import {Component} from "@angular/core";
import {RouterLink, RouterOutlet} from "@angular/router";

@Component({
  selector: 'item-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  templateUrl: './item.component.html',
})
export class ItemComponent {
  title= "Товар"
}
