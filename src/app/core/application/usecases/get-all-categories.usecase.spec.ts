import { TestBed } from '@angular/core/testing';
import { firstValueFrom, of, throwError } from 'rxjs';
import { CategoryRepository } from '../../domain/repositories/category.repository';
import { GetAllCategoriesUseCase } from './get-all-categories.usecase';

describe('GetAllCategoriesUseCase', () => {
  let useCase: GetAllCategoriesUseCase;

  const countCategories = 5;
  const CATEGORIES_MOCK = [
    { id: 1, name: 'Categoria 1', area: 'Technology' as const },
    { id: 2, name: 'Categoria 2', area: 'Health' as const },
  ];

  const CategoryRepositoryMock: jest.Mocked<CategoryRepository> = {
    getAll: jest.fn(),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [
        GetAllCategoriesUseCase,
        { provide: CategoryRepository, useValue: CategoryRepositoryMock },
      ],
    }).compileComponents();

    useCase = TestBed.inject(GetAllCategoriesUseCase);
  });

  it('deberia crearse correctamente', () => {
    expect(useCase).toBeInstanceOf(GetAllCategoriesUseCase);
  });

  it('deberia delegar la llamada al repositorio', async () => {
    CategoryRepositoryMock.getAll.mockReturnValue(of(CATEGORIES_MOCK));

    const result = await firstValueFrom(useCase.execute(countCategories));

    expect(CategoryRepositoryMock.getAll).toHaveBeenCalledTimes(1);
    expect(CategoryRepositoryMock.getAll).toHaveBeenCalledWith(countCategories);
    expect(result).toEqual(CATEGORIES_MOCK);
  });

  it('deberia propagar errores del repositorio', async () => {
    const errorMessage = 'Fallo la busqueda de categorias';
    CategoryRepositoryMock.getAll.mockReturnValue(
      throwError(() => new Error(errorMessage))
    );

    await expect(firstValueFrom(useCase.execute(countCategories))).rejects.toThrow(errorMessage);
  });
});
