import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Category } from '../../../domain/models/category.model';
import { CategoryRepository } from '../../../domain/repositories/category.repository';
import { DataService } from '../../services/data.service';

/**
 * CategorySpringBootRepositoryImpl
 * 
 * Concrete implementation of the CategoryRepository that retrieves categories
 * from a Spring Boot backend API. This is part of the infrastructure layer's
 * repository implementations, demonstrating the Clean Architecture pattern.
 * 
 * This implementation is used when the application is configured to consume
 * category data from the Spring Boot REST API service running on port 8080.
 * It makes HTTP requests to the Spring Boot API endpoints.
 * 
 * @class CategorySpringBootRepositoryImpl
 * @extends CategoryRepository
 * @injectable
 * 
 * @example
 * // In app.config.ts
 * {
 *   provide: CategoryRepository,
 *   useClass: CategorySpringBootRepositoryImpl
 * }
 */
@Injectable()
export class CategorySpringBootRepositoryImpl extends CategoryRepository {
  private dataService = inject(DataService);

  /**
   * Retrieve all categories from the Spring Boot backend
   * 
   * Makes an HTTP GET request to the Spring Boot API endpoint to fetch categories.
   * The endpoint is configured in the DataService using the environment configuration.
   * 
   * @param {number} countCategories - The number of categories to retrieve
   * @returns {Observable<Category[]>} - An observable emitting an array of categories from Spring Boot API
   * 
   * @example
   * this.getAll(10).subscribe(categories => {
   *   console.log('Categories from Spring Boot:', categories);
   * });
   */
  getAll(countCategories: number): Observable<Category[]> {
    return this.dataService.getAllCategoriesSpringBoot(countCategories);
  }
}
