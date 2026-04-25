import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { BadgeAtom, BadgeType } from '@brejcha13320/design-system-bootstrap';
import { Book, BookGenre } from '../../../core/domain/models/book.model';

@Component({
  selector: 'app-books-table',
  templateUrl: './books-table.component.html',
  imports: [CommonModule, BadgeAtom],
})
export class BooksTableComponent {
  @Input() books: Book[] = [];

  genreMap: Record<BookGenre, BadgeType> = {
    'Ficción': 'primary',
    'No Ficción': 'secondary',
    'Ciencia Ficción': 'info',
    'Fantasía': 'success',
    'Misterio': 'warning',
  };
}
