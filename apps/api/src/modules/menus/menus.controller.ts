import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards, Inject } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { MenusService } from './menus.service';
import { CreateMenuItemDto, UpdateMenuItemDto } from './dto/menu-item.dto';

@ApiTags('Menus')
@Controller('menus')
export class MenusController {
  constructor(@Inject(MenusService) private readonly menusService: MenusService) {}

  @Get('restaurant/:restaurantId')
  @ApiOperation({ summary: 'Get menu items by restaurant ID' })
  @ApiResponse({ status: 200, description: 'Return list of menu items' })
  async findByRestaurant(@Param('restaurantId') restaurantId: string) {
    return this.menusService.findByRestaurantId(restaurantId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get menu item by ID' })
  @ApiResponse({ status: 200, description: 'Return menu item detail' })
  async findById(@Param('id') id: string) {
    return this.menusService.findById(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'RESTAURANT_OWNER', 'RESTAURANT_MANAGER')
  @Post()
  @ApiOperation({ summary: 'Add a new menu item' })
  @ApiResponse({ status: 201, description: 'Menu item created successfully' })
  async create(@Body() createDto: CreateMenuItemDto) {
    return this.menusService.create(createDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'RESTAURANT_OWNER', 'RESTAURANT_MANAGER')
  @Patch(':id')
  @ApiOperation({ summary: 'Update a menu item' })
  @ApiResponse({ status: 200, description: 'Menu item updated successfully' })
  async update(@Param('id') id: string, @Body() updateDto: UpdateMenuItemDto) {
    return this.menusService.update(id, updateDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'RESTAURANT_OWNER', 'RESTAURANT_MANAGER')
  @Delete(':id')
  @ApiOperation({ summary: 'Delete a menu item' })
  @ApiResponse({ status: 200, description: 'Menu item successfully deleted' })
  async delete(@Param('id') id: string) {
    return this.menusService.delete(id);
  }

  // --- MENU CATEGORY ENDPOINTS ---

  @Get('categories/restaurant/:restaurantId')
  @ApiOperation({ summary: 'Get menu categories by restaurant ID' })
  async getCategories(@Param('restaurantId') restaurantId: string) {
    return this.menusService.getCategories(restaurantId);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'RESTAURANT_OWNER', 'RESTAURANT_MANAGER')
  @Post('categories')
  @ApiOperation({ summary: 'Create a new menu category' })
  async createCategory(@Body() createDto: any) {
    return this.menusService.createCategory(createDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'RESTAURANT_OWNER', 'RESTAURANT_MANAGER')
  @Patch('categories/sort')
  @ApiOperation({ summary: 'Bulk sort menu categories' })
  async sortCategories(@Body() body: { categories: any[] }) {
    await this.menusService.sortCategories(body.categories);
    return { success: true };
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'RESTAURANT_OWNER', 'RESTAURANT_MANAGER')
  @Patch('categories/:id')
  @ApiOperation({ summary: 'Update or Toggle a menu category' })
  async updateCategory(@Param('id') id: string, @Body() updateDto: any) {
    return this.menusService.updateCategory(id, updateDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'RESTAURANT_OWNER', 'RESTAURANT_MANAGER')
  @Delete('categories/:id')
  @ApiOperation({ summary: 'Delete a menu category' })
  async deleteCategory(@Param('id') id: string) {
    return this.menusService.deleteCategory(id);
  }
}
