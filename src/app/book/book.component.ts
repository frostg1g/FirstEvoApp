import { Component } from '@angular/core';
import {BooksService} from "./books.service";
import {JsonPipe} from "@angular/common";

@Component({
  selector: 'app-book',
  standalone: true,
  imports: [
    JsonPipe
  ],
  templateUrl: './book.component.html',
  styleUrl: './book.component.css'
})
export class BookComponent {
  constructor(
    protected booksService: BooksService,
  ) { }
}
