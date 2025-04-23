import { Body, Controller, Delete, Get, Param, Post } from '@nestjs/common';
import { AssetsService } from './assets.service';
import { CreateAssetDto } from './dto/create-assets.dto';
import { UpdateAssetDto } from './dto/update-assets.dto';
import { Asset } from './schemas/assets.schema';

@Controller('assets')
export class AssetsController {
  constructor(private readonly catsService: AssetsService) {}

  @Post()
  async create(@Body() createAssetDto: CreateAssetDto) {
    return this.catsService.create(createAssetDto);
  }

  @Get()
  async findAll(): Promise<Asset[]> {
    return this.catsService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Asset> {
    return this.catsService.findOne(id);
  }

  @Post(':id')
  async update(@Param('id') id: string, @Body() updateAssetDto: UpdateAssetDto) {
    return this.catsService.update(id, updateAssetDto);
  }

  @Delete(':id')
  async delete(@Param('id') id: string) {
    return this.catsService.delete(id);
  }
}
