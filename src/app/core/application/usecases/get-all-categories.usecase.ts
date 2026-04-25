import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../../domain/models/category.model';
import { CategoryRepository } from '../../domain/repositories/category.repository';

/**
 * GetAllCategoriesUseCase
 * 
 * Application layer use case that handles the retrieval of all categories.
 * This use case implements the Clean Architecture pattern by orchestrating
 * the interaction between the presentation layer and the domain repositories.
 * 
 * It abstracts the business logic for fetching categories, allowing the
 * presentation layer to remain independent of the underlying data source.
 * 
 * @class GetAllCategoriesUseCase
 * @injectable
 * 
 * @example
 * const useCase = inject(GetAllCategoriesUseCase);
 * useCase.execute(10).subscribe(categories => {
 *   console.log('Retrieved', categories.length, 'categories');
 * });
 */
@Injectable()
export class GetAllCategoriesUseCase {
  /**
   * Reference to the category repository implementation
   * @private
   * @type {CategoryRepository}
   */
  private categoryRepository = inject(CategoryRepository);

  /**
   * Execute the use case to retrieve all categories
   * 
   * Delegates to the injected CategoryRepository to fetch categories.
   * The repository implementation determines the data source (local, Node, SpringBoot).
   * 
   * @param {number} countCategories - The number of categories to retrieve from the data source
   * @returns {Observable<Category[]>} - An observable emitting an array of categories
   * 
   * @example
   * this.execute(10).subscribe({
   *   next: (categories) => console.log('Got', categories.length, 'categories'),
   *   error: (error) => console.error('Failed to fetch categories:', error)
   * });
   */
  execute(countCategories: number): Observable<Category[]> {
    return this.categoryRepository.getAll(countCategories);
  }
}
