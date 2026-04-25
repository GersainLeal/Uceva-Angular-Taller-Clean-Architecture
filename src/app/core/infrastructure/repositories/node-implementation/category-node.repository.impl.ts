import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../../../domain/models/category.model';
import { CategoryRepository } from '../../../domain/repositories/category.repository';
import { DataService } from '../../services/data.service';

/**
 * CategoryNodeRepositoryImpl
 * 
 * Concrete implementation of the CategoryRepository that retrieves categories
 * from a Node.js backend API. This is part of the infrastructure layer's
 * repository implementations, demonstrating the Clean Architecture pattern.
 * 
 * This implementation is used when the application is configured to consume
 * category data from the Node.js Express backend service running on port 3000.
 * It makes HTTP requests to the Node.js API endpoints.
 * 
 * @class CategoryNodeRepositoryImpl
 * @extends CategoryRepository
 * @injectable
 * 
 * @example
 * // In app.config.ts
 * {
 *   provide: CategoryRepository,
 *   useClass: CategoryNodeRepositoryImpl
 * }
 */
@Injectable()
export class CategoryNodeRepositoryImpl extends CategoryRepository {
  private dataService = inject(DataService);

  /**
   * Retrieve all categories from the Node.js backend
   * 
   * Makes an HTTP GET request to the Node.js API endpoint to fetch categories.
   * The endpoint is configured in the DataService using the environment configuration.
   * 
   * @param {number} countCategories - The number of categories to retrieve
   * @returns {Observable<Category[]>} - An observable emitting an array of categories from Node.js API
   * 
   * @example
   * this.getAll(10).subscribe(categories => {
   *   console.log('Categories from Node:', categories);
   * });
   */
  getAll(countCategories: number): Observable<Category[]> {
    return this.dataService.getAllCategoriesNode(countCategories);
  }
}
