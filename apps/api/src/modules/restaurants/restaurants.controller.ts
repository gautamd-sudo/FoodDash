import { Controller, Get, Post, Patch, Body, Param, UseGuards, Inject } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RestaurantsService } from './restaurants.service';
import { CreateRestaurantDto, UpdateRestaurantSettingsDto } from './dto/restaurant.dto';

@ApiTags('Restaurants')
@Controller('restaurants')
export class RestaurantsController {
  constructor(@Inject(RestaurantsService) private readonly restaurantsService: RestaurantsService) {}

  @Get()
  @ApiOperation({ summary: 'List all restaurants' })
  @ApiResponse({ status: 200, description: 'Return a list of all restaurants' })
  async findAll() {
    return this.restaurantsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a restaurant by ID' })
  @ApiResponse({ status: 200, description: 'Return the restaurant object' })
  async findById(@Param('id') id: string) {
    return this.restaurantsService.findById(id);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'RESTAURANT_OWNER')
  @Post()
  @ApiOperation({ summary: 'Create a new restaurant (Registration)' })
  @ApiResponse({ status: 201, description: 'Restaurant created successfully' })
  async create(@CurrentUser() user: any, @Body() createDto: CreateRestaurantDto) {
    // Automatically assign the ownerId to the creator if they are an OWNER
    return this.restaurantsService.create({
      ...createDto,
      ownerId: user.id,
      managers: [user.id],
      approvalStatus: user.role === 'ADMIN' ? 'APPROVED' : 'PENDING'
    });
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'RESTAURANT_OWNER', 'RESTAURANT_MANAGER')
  @Patch(':id')
  @ApiOperation({ summary: 'Update a restaurant settings' })
  @ApiResponse({ status: 200, description: 'Restaurant updated successfully' })
  async update(@Param('id') id: string, @Body() updateDto: UpdateRestaurantSettingsDto) {
    return this.restaurantsService.update(id, updateDto);
  }

  @ApiBearerAuth()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Patch(':id/approve')
  @ApiOperation({ summary: 'Approve or Reject a restaurant' })
  @ApiResponse({ status: 200, description: 'Restaurant approval status updated' })
  async approve(@Param('id') id: string, @Body() body: { status: 'APPROVED' | 'REJECTED' }) {
    return this.restaurantsService.update(id, { approvalStatus: body.status });
  }
}
