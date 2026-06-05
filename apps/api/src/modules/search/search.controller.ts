import { Controller, Get, Query, UseInterceptors } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery } from '@nestjs/swagger';
import { SearchService, SearchQueryDto } from './search.service';

@ApiTags('Search')
@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get()
  @ApiOperation({ summary: 'Global search for restaurants and menu items' })
  @ApiResponse({ status: 200, description: 'Returns search results including restaurants and matching menu items' })
  @ApiQuery({ name: 'query', required: false, type: String })
  @ApiQuery({ name: 'lat', required: false, type: Number })
  @ApiQuery({ name: 'lng', required: false, type: Number })
  @ApiQuery({ name: 'radiusKm', required: false, type: Number })
  @ApiQuery({ name: 'cuisine', required: false, type: String })
  @ApiQuery({ name: 'sortBy', required: false, enum: ['relevance', 'rating', 'distance', 'deliveryFee'] })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'skip', required: false, type: Number })
  async globalSearch(
    @Query('query') query: string,
    @Query('lat') lat: number,
    @Query('lng') lng: number,
    @Query('radiusKm') radiusKm: number,
    @Query('cuisine') cuisine: string,
    @Query('sortBy') sortBy: 'relevance' | 'rating' | 'distance' | 'deliveryFee',
    @Query('limit') limit: number,
    @Query('skip') skip: number,
  ) {
    const params: SearchQueryDto = {
      query,
      lat: lat ? Number(lat) : undefined,
      lng: lng ? Number(lng) : undefined,
      radiusKm: radiusKm ? Number(radiusKm) : undefined,
      cuisine,
      sortBy,
      limit: limit ? Number(limit) : undefined,
      skip: skip ? Number(skip) : undefined,
    };

    return this.searchService.globalSearch(params);
  }
}
