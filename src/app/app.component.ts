import { Component } from '@angular/core';
import {NgForOf, DatePipe} from "@angular/common";
import {AddFivePipe} from "./add-five.pipe";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgForOf, DatePipe, AddFivePipe],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  Name_car = [
    {
      name: "Chevrolet"
    },
    {
      name: "BMW"
    },
    {
      name: "Mercedes"
    },
    {
      name: "BYD"
    },
    {
      name: "Toyota",
    }
  ]
  date_now = new Date();
  num = 5
}
