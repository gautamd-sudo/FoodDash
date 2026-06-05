import { Test, TestingModule } from '@nestjs/testing';
import { MenusController } from './menus.controller';
import { MenusService } from './menus.service';

describe('MenusController', () => {
  let controller: MenusController;
  let service: MenusService;

  const mockMenusService = {
    getCategories: jest.fn(),
    createCategory: jest.fn(),
    updateCategory: jest.fn(),
    deleteCategory: jest.fn(),
    sortCategories: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    delete: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MenusController],
      providers: [
        {
          provide: MenusService,
          useValue: mockMenusService,
        },
      ],
    }).compile();

    controller = module.get<MenusController>(MenusController);
    service = module.get<MenusService>(MenusService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('getCategories', () => {
    it('should return categories for a restaurant', async () => {
      const result = [{ _id: '1', name: 'Appetizers' }];
      mockMenusService.getCategories.mockResolvedValue(result);

      expect(await controller.getCategories('rest1')).toBe(result);
      expect(service.getCategories).toHaveBeenCalledWith('rest1');
    });
  });

  describe('createCategory', () => {
    it('should create a new category', async () => {
      const dto = { restaurantId: 'rest1', name: 'Drinks' };
      const result = { _id: '2', ...dto };
      mockMenusService.createCategory.mockResolvedValue(result);

      expect(await controller.createCategory(dto)).toBe(result);
      expect(service.createCategory).toHaveBeenCalledWith(dto);
    });
  });

  describe('sortCategories', () => {
    it('should execute bulk sort operations', async () => {
      const body = { categories: [{ id: '1', sortOrder: 1 }] };
      mockMenusService.sortCategories.mockResolvedValue(undefined);

      const result = await controller.sortCategories(body);
      expect(result).toEqual({ success: true });
      expect(service.sortCategories).toHaveBeenCalledWith(body.categories);
    });
  });
  describe('create', () => {
    it('should create a menu item', async () => {
      const dto = { restaurantId: 'rest1', name: 'Pizza', description: 'Cheese', price: 10, category: 'cat1' };
      const result = { _id: '1', ...dto };
      mockMenusService.create.mockResolvedValue(result);

      expect(await controller.create(dto as any)).toBe(result);
      expect(service.create).toHaveBeenCalledWith(dto);
    });
  });

  describe('update', () => {
    it('should update a menu item availability', async () => {
      const updateDto = { isAvailable: false };
      mockMenusService.update.mockResolvedValue({ _id: '1', isAvailable: false });

      const result = await controller.update('1', updateDto as any);
      expect(result).toHaveProperty('isAvailable', false);
      expect(service.update).toHaveBeenCalledWith('1', updateDto);
    });
  });

  describe('delete', () => {
    it('should delete a menu item', async () => {
      mockMenusService.delete.mockResolvedValue({ deleted: true });

      const result = await controller.delete('1');
      expect(result).toEqual({ deleted: true });
      expect(service.delete).toHaveBeenCalledWith('1');
    });
  });
});
