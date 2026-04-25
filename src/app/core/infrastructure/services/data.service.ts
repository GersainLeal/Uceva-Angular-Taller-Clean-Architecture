import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { faker } from '@faker-js/faker';
import { Observable, of } from "rxjs";
import { environment } from "../../../../environments/environment";
import { Category, CategoryArea } from '../../domain/models/category.model';
import { Product, ProductCategory } from "../../domain/models/product.model";
import { User, UserEngineering } from "../../domain/models/user.model";
import { Book, BookGenre } from "../../domain/models/book.model";

/**
 * Servicio de infraestructura para obtención de datos.
 *
 * @remarks
 * Esta clase pertenece a la **capa de Infrastructure** y actúa
 * como un **Data Source** que provee información desde
 * diferentes orígenes:
 *
 * - Datos locales simulados (mocks)
 * - Backend Node.js mediante HTTP
 *
 * ❗ No contiene lógica de negocio.
 * ❗ No debe ser consumido directamente por los casos de uso.
 *
 * Es utilizado por repositorios o servicios de infraestructura
 * que adaptan los datos al dominio.
 */
@Injectable({ providedIn: 'root' })
export class DataService {
    /**
     * Cliente HTTP de Angular.
     *
     * @remarks
     * Se inyecta mediante la API `inject()` de Angular
     * para evitar el uso de constructores explícitos.
     */
    private httpClient = inject(HttpClient);
    /**
     * URL base del backend Node.js.
     *
     * @remarks
     * Se construye a partir de la configuración de entorno
     * definida en `environment`.
     */
    private nodeUrl = `${environment.baseUrlNode}/api`;
    /**
     * URL base del backend SpringBoot.
     *
     * @remarks
     * Se construye a partir de la configuración de entorno
     * definida en `environment`.
     */
    private springBootUrl = `${environment.baseUrlSpringBoot}/api`;


    /**
     * Obtiene el listado de USUARIOS desde datos locales simulados.
     *
     *
     * @param countUsers - Cantidad de usuarios a solicitar
     * @returns Observable que emite un arreglo de {@link User}
     */
    getAllUsersLocal(countUsers: number): Observable<User[]> {
        const users: User[] = [];
        const userEngineerings: UserEngineering[] = [
            'Sistemas',
            'Electronica',
            'Biomedica',
            'Industrial',
            'Ambiental',
        ];

        for(let i = 1 ; i <= countUsers ; i++){
            users.push({
                id: i,
                name: this.pickByIndex(this.firstNames, i),
                lastName: this.pickByIndex(this.lastNames, i),
                age: 18 + (i % 48),
                email: `user${i}@uceva.edu.co`,
                engineering: this.pickByIndex(userEngineerings, i),
            })
        }

        return of(users);
    }

    /**
     * Obtiene el listado de productos desde datos locales simulados.
     *
     * @param countProducts - Cantidad de productos a solicitar
     * @returns Observable que emite un arreglo de {@link Product}
     */
    getAllProductsLocal(countProducts: number): Observable<Product[]> {
        const products: Product[] = [];
        const productCategories: ProductCategory[] = [
            'Carnes',
            'Frutas',
            'Lacteos',
            'Verduras'
        ];
        for(let i = 1; i <= countProducts ; i++){
            products.push({
                id: i,
                name: `Producto ${i}`,
                price: Number((10 + i * 7.5).toFixed(2)),
                category: this.pickByIndex(productCategories, i),
            })
        }
        return of(products);
    }

    /**
     * Obtiene el listado de categorías desde datos locales simulados.
     *
     * @remarks
     * Genera categorías locales con datos simulados sin hacer peticiones al servidor.
     * Útil para desarrollo, testing y demostración sin dependencias externas.
     *
     * @param countCategories - Cantidad de categorías a solicitar
     * @returns Observable que emite un arreglo de {@link Category}
     *
     * @example
     * ```ts
     * this.dataService.getAllCategoriesLocal(10).subscribe(categories => {
     *   console.log(categories);
     * });
     * ```
     */
    getAllCategoriesLocal(countCategories: number): Observable<Category[]> {
        const categories: Category[] = [];
        const categoryAreas: CategoryArea[] = [
            'Technology',
            'Health',
            'Finance',
            'Education',
        ];

        for (let i = 1; i <= countCategories; i++) {
            categories.push({
                id: i,
                name: `Categoria ${i}`,
                area: this.pickByIndex(categoryAreas, i),
            });
        }

        return of(categories);
    }

    /**
     * Obtiene el listado de usuarios desde el backend Node.js.
     *
     * @remarks
     * Realiza una petición HTTP GET al endpoint
     * `/users/{countUsers}`.
     *
     * El número de usuarios a obtener se define
     * mediante el parámetro `countUsers`.
     *
     * @param countUsers - Cantidad de usuarios a solicitar
     * @returns Observable que emite un arreglo de {@link User}
     *
     * @example
     * ```ts
     * this.dataService.getAllUsersNode(10).subscribe(users => {
     *   console.log(users);
     * });
     * ```
     */
    getAllUsersNode(countUsers: number): Observable<User[]> {
        return this.httpClient.get<User[]>(`${this.nodeUrl}/users/${countUsers}`);
    }

    /**
     * Obtiene el listado de productos desde el backend Node.js.
     *
     * @remarks
     * Realiza una petición HTTP GET al endpoint
     * `/products/{countProducts}`.
     *
     * @param countProducts - Cantidad de productos a solicitar
     * @returns Observable que emite un arreglo de {@link Product}
     *
     * @example
     * ```ts
     * this.dataService.getAllProductsNode(5).subscribe(products => {
     *   console.log(products);
     * });
     * ```
     */
    getAllProductsNode(countProducts: number): Observable<Product[]> {
        return this.httpClient.get<Product[]>(`${this.nodeUrl}/products/${countProducts}`);
    }

    /**
     * Obtiene el listado de categorías desde el backend Node.js.
     *
     * @remarks
     * Realiza una petición HTTP GET al endpoint `/categories/{countCategories}`.
     *
     * @param countCategories - Cantidad de categorías a solicitar
     * @returns Observable que emite un arreglo de {@link Category}
     *
     * @example
     * ```ts
     * this.dataService.getAllCategoriesNode(10).subscribe(categories => {
     *   console.log(categories);
     * });
     * ```
     */
    getAllCategoriesNode(countCategories: number): Observable<Category[]> {
        return this.httpClient.get<Category[]>(`${this.nodeUrl}/categories/${countCategories}`);
    }

    /**
     * Obtiene el listado de usuarios desde el backend SpringBoot.
     *
     * @remarks
     * Realiza una petición HTTP GET al endpoint
     * `/users/{countUsers}`.
     *
     * El número de usuarios a obtener se define
     * mediante el parámetro `countUsers`.
     *
     * @param countUsers - Cantidad de usuarios a solicitar
     * @returns Observable que emite un arreglo de {@link User}
     *
     * @example
     * ```ts
     * this.dataService.getAllUsersSpringBoot(10).subscribe(users => {
     *   console.log(users);
     * });
     * ```
     */
    getAllUsersSpringBoot(countUsers: number): Observable<User[]> {
        return this.httpClient.get<User[]>(`${this.springBootUrl}/users/${countUsers}`);
    }

    /**
     * Obtiene el listado de productos desde el backend SpringBoot.
     *
     * @remarks
     * Realiza una petición HTTP GET al endpoint
     * `/products/{countProducts}`.
     *
     * @param countProducts - Cantidad de productos a solicitar
     * @returns Observable que emite un arreglo de {@link Product}
     *
     * @example
     * ```ts
     * this.dataService.getAllProductsSpringBoot(5).subscribe(products => {
     *   console.log(products);
     * });
     * ```
     */
    getAllProductsSpringBoot(countProducts: number): Observable<Product[]> {
        return this.httpClient.get<Product[]>(`${this.springBootUrl}/products/${countProducts}`);
    }

    /**
     * Obtiene el listado de libros desde datos locales simulados.
     *
     * @param countBooks - Cantidad de libros a solicitar
     * @returns Observable que emite un arreglo de {@link Book}
     */
    getAllBooksLocal(countBooks: number): Observable<Book[]> {
        const books: Book[] = [];
        const bookGenres: BookGenre[] = [
            'Ficción',
            'No Ficción',
            'Ciencia Ficción',
            'Fantasía',
            'Misterio'
        ];
        for(let i = 1; i <= countBooks ; i++){
            books.push({
                id: i,
                title: faker.book.title(),
                author: faker.book.author(),
                price: Number(
                    faker.commerce.price({ min: 10000, max: 100000, dec: 0 })
                ),
                genre: faker.helpers.arrayElement(bookGenres),
                year: faker.number.int({ min: 1900, max: 2024 }),
            })
        }
        return of(books);
    }

    /**
     * Obtiene el listado de libros desde el backend Node.js.
     *
     * @remarks
     * Realiza una petición HTTP GET al endpoint
     * `/books/{countBooks}`.
     *
     * @param countBooks - Cantidad de libros a solicitar
     * @returns Observable que emite un arreglo de {@link Book}
     *
     * @example
     * ```ts
     * this.dataService.getAllBooksNode(5).subscribe(books => {
     *   console.log(books);
     * });
     * ```
     */
    getAllBooksNode(countBooks: number): Observable<Book[]> {
        return this.httpClient.get<Book[]>(`${this.nodeUrl}/books/${countBooks}`);
    }

    /**
     * Obtiene el listado de libros desde el backend SpringBoot.
     *
     * @remarks
     * Realiza una petición HTTP GET al endpoint
     * `/books/{countBooks}`.
     *
     * @param countBooks - Cantidad de libros a solicitar
     * @returns Observable que emite un arreglo de {@link Book}
     *
     * @example
     * ```ts
     * this.dataService.getAllBooksSpringBoot(5).subscribe(books => {
     *   console.log(books);
     * });
     * ```
     */
    getAllBooksSpringBoot(countBooks: number): Observable<Book[]> {
        return this.httpClient.get<Book[]>(`${this.springBootUrl}/books/${countBooks}`);
    }

    /**
     * Obtiene el listado de categorías desde el backend SpringBoot.
     *
     * @remarks
     * Realiza una petición HTTP GET al endpoint `/categories/{countCategories}`.
     *
     * @param countCategories - Cantidad de categorías a solicitar
     * @returns Observable que emite un arreglo de {@link Category}
     *
     * @example
     * ```ts
     * this.dataService.getAllCategoriesSpringBoot(10).subscribe(categories => {
     *   console.log(categories);
     * });
     * ```
     */
    getAllCategoriesSpringBoot(countCategories: number): Observable<Category[]> {
        return this.httpClient.get<Category[]>(`${this.springBootUrl}/categories/${countCategories}`);
    }

    private firstNames = ['Ana', 'Luis', 'Sofia', 'Carlos', 'Maria'];
    private lastNames = ['Garcia', 'Lopez', 'Martinez', 'Hernandez', 'Perez'];

    private pickByIndex<T>(items: T[], index: number): T {
        return items[(index - 1) % items.length];
    }

}