import { Component, Input } from '@angular/core';
import { BadgeAtom, BadgeType } from '@brejcha13320/design-system-bootstrap';
import { Category, CategoryArea } from '../../../core/domain/models/category.model';

/**
 * CategoriesTableComponent
 * 
 * Presentation layer component that displays a table of categories.
 * This component is responsible for rendering category data in a tabular format
 * with visual badges representing each category's area classification.
 * 
 * @component
 * @example
 * <app-categories-table [categories]="categories"></app-categories-table>
 * 
 * @selector app-categories-table
 */
@Component({
  selector: 'app-categories-table',
  templateUrl: './categories-table.component.html',
  imports: [BadgeAtom],
})
export class CategoriesTableComponent {
  /**
   * Input array of categories to display in the table
   * @type {Category[]}
   */
  @Input() categories: Category[] = [];

  /**
   * Mapping of category areas to badge visual types for UI representation.
   * Each area type is associated with a specific badge style:
   * - Technology: primary badge style
   * - Health: success badge style (green)
   * - Finance: warning badge style (yellow)
   * - Education: secondary badge style
   * @type {Record<CategoryArea, BadgeType>}
   */
  areaMap: Record<CategoryArea, BadgeType> = {
    Technology: 'primary',
    Health: 'success',
    Finance: 'warning',
    Education: 'secondary',
  };
}
