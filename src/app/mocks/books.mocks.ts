import { Book } from "../core/domain/models/book.model";

export const BOOKS_MOCK: Book[] = [
    {
        id: 1,
        title: 'Cien años de soledad',
        author: 'Gabriel García Márquez',
        genre: 'Ficción',
        year: 1967,
        price: 45000,
    },
    {
        id: 2,
        title: 'El Quijote',
        author: 'Miguel de Cervantes',
        genre: 'Ficción',
        year: 1605,
        price: 38000,
    },
    {
        id: 3,
        title: 'Fundación',
        author: 'Isaac Asimov',
        genre: 'Ciencia Ficción',
        year: 1951,
        price: 52000,
    },
    {
        id: 4,
        title: 'El señor de los anillos',
        author: 'J.R.R. Tolkien',
        genre: 'Fantasía',
        year: 1954,
        price: 62000,
    },
    {
        id: 5,
        title: 'Asesinato en el Orient Express',
        author: 'Agatha Christie',
        genre: 'Misterio',
        year: 1934,
        price: 35000,
    },
    {
        id: 6,
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        genre: 'No Ficción',
        year: 2011,
        price: 48000,
    }
];
