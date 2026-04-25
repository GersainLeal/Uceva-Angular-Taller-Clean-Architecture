import { Observable } from 'rxjs';
import { Category } from '../models/category.model';

/**
 * CategoryRepository
 * 
 * Abstract repository class for managing category data in the domain layer.
 * This class defines the contract that all category repository implementations
 * must follow, ensuring consistency across different data sources (local, Node.js, Spring Boot).
 * 
 * This is part of the Clean Architecture pattern where the domain layer
 * defines interfaces and the infrastructure layer provides implementations.
 */
export abstract class CategoryRepository {
  /**
   * Retrieve all categories from the data source
   * @abstract
   * @param countCategories - The number of categories to retrieve
   * @returns Observable<Category[]> - An observable emitting an array of categories
   */
  abstract getAll(countCategories: number): Observable<Category[]>;
}
