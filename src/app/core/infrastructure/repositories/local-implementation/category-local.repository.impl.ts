import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../../../domain/models/category.model';
import { CategoryRepository } from '../../../domain/repositories/category.repository';
import { DataService } from '../../services/data.service';

/**
 * CategoryLocalRepositoryImpl
 * 
 * Concrete implementation of the CategoryRepository that retrieves categories
 * from local mock data storage. This is part of the infrastructure layer's
 * repository implementations, demonstrating the Clean Architecture pattern.
 * 
 * This implementation is used when the application is configured to use
 * local data instead of remote backends (Node.js or Spring Boot). It provides
 * an isolated environment for testing and development without requiring
 * backend services to be running.
 * 
 * @class CategoryLocalRepositoryImpl
 * @extends CategoryRepository
 * @injectable
 * 
 * @example
 * // In app.config.ts
 * {
 *   provide: CategoryRepository,
 *   useClass: CategoryLocalRepositoryImpl
 * }
 */
@Injectable()
export class CategoryLocalRepositoryImpl extends CategoryRepository {
  private dataService = inject(DataService);

  /**
   * Retrieve all categories from local mock data
   * 
   * Delegates to the DataService which generates or retrieves
   * mock category data from in-memory storage.
   * 
   * @param {number} countCategories - The number of categories to retrieve
   * @returns {Observable<Category[]>} - An observable emitting an array of locally stored categories
   * 
   * @example
   * this.getAll(10).subscribe(categories => {
   *   console.log('Local categories:', categories);
   * });
   */
  getAll(countCategories: number): Observable<Category[]> {
    return this.dataService.getAllCategoriesLocal(countCategories);
  }
}
