/**
 * Category Interface
 * 
 * Represents a category entity in the domain layer.
 * Categories are used to classify and organize items in the system.
 * Each category has a unique identifier, a descriptive name, and belongs
 * to a specific area of knowledge or business domain.
 * 
 * @interface Category
 * @example
 * const category: Category = {
 *   id: 1,
 *   name: 'Web Development',
 *   area: 'Technology'
 * };
 */
export interface Category {
  /**
   * Unique identifier for the category
   * @type {number}
   */
  id: number;

  /**
   * Display name of the category
   * @type {string}
   */
  name: string;

  /**
   * The area or domain this category belongs to
   * @type {CategoryArea}
   */
  area: CategoryArea;
}

/**
 * CategoryArea Type
 * 
 * A union type that defines the possible areas or domains for categories.
 * Each category must belong to one of these predefined areas to maintain
 * consistency and enable categorization throughout the application.
 * 
 * Supported areas:
 * - 'Technology': For tech-related categories
 * - 'Health': For health and wellness categories
 * - 'Finance': For financial and economics categories
 * - 'Education': For educational and learning categories
 * 
 * @type CategoryArea
 * @typedef {'Technology' | 'Health' | 'Finance' | 'Education'} CategoryArea
 * 
 * @example
 * const area: CategoryArea = 'Technology';
 */
export type CategoryArea = 'Technology' | 'Health' | 'Finance' | 'Education';
