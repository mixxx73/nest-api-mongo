import { IsString, IsNotEmpty, IsNumber, IsBoolean, IsEnum, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { AssetCategory } from '../enums/asset-category.enum';

export class UpdateAssetDto {
  @IsString()
  @IsOptional()
  readonly name?: string;
  @IsNumber()
  @IsOptional()
  @Type(() => Number)
  readonly value?: number;
  @IsBoolean()
  @IsOptional()
  readonly active?: boolean;
  @IsEnum(AssetCategory)
  @IsOptional()
  readonly category?: AssetCategory;
}
