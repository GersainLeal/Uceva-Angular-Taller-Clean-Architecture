import { Component, inject } from '@angular/core';
import { GetAllCategoriesUseCase } from '../../../core/application/usecases/get-all-categories.usecase';
import { Category } from '../../../core/domain/models/category.model';
import { AlertComponent } from '../../components/alert/alert.component';
import { CategoriesTableComponent } from '../../components/categories-table/categories-table.component';
import { State } from '../../interfaces/state.interface';

/**
 * CategoriesPage
 * 
 * Presentation layer page component for displaying categories.
 * This page orchestrates the retrieval and display of category data
 * by using the GetAllCategoriesUseCase to fetch data and managing
 * the UI state (loading, success, error).
 * 
 * The component implements the following flow:
 * 1. On initialization, it sets the state to 'loading'
 * 2. Executes the GetAllCategoriesUseCase to fetch 10 categories
 * 3. On success, updates the categories array and sets state to 'success'
 * 4. On error, logs the error and sets state to 'error'
 * 
 * @component
 * @selector app-categories
 * @example
 * // In route configuration
 * {
 *   path: 'categories',
 *   component: CategoriesPage
 * }
 */
@Component({
  selector: 'app-categories',
  templateUrl: './categories.page.html',
  imports: [CategoriesTableComponent, AlertComponent],
  providers: [GetAllCategoriesUseCase],
})
export class CategoriesPage {
  /**
   * Array of categories retrieved from the data source
   * @type {Category[]}
   */
  categories: Category[] = [];

  /**
   * Current state of the page (init, loading, success, error)
   * Used to determine which UI should be displayed
   * @type {State}
   */
  state: State = 'init';

  private getAllCategoriesUseCase = inject(GetAllCategoriesUseCase);

  /**
   * Angular lifecycle hook - Initialize component and load categories
   * 
   * This method is automatically called by Angular after the component is instantiated.
   * It sets the state to 'loading', executes the GetAllCategoriesUseCase to fetch categories,
   * and updates the component state based on the result (success or error).
   * 
   * The flow is:
   * 1. Set state to 'loading'
   * 2. Subscribe to GetAllCategoriesUseCase.execute(10)
   * 3. On success: update categories and set state to 'success'
   * 4. On error: log error and set state to 'error'
   * 
   * @returns {void}
   */
  ngOnInit(): void {
    this.state = 'loading';
    this.getAllCategoriesUseCase.execute(10).subscribe({
      next: (categories) => {
        this.categories = categories;
        this.state = 'success';
      },
      error: (error) => {
        console.error(error);
        this.state = 'error';
      },
    });
  }
}
