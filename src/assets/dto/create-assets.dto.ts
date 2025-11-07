import { IsString, IsNotEmpty, IsNumber, IsBoolean, IsEnum, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { AssetCategory } from '../enums/asset-category.enum';


export class CreateAssetDto {
  @IsString()
  @IsNotEmpty()
  readonly name: string;
  @IsNumber()
  @IsNotEmpty()
  @Type(() => Number)
  readonly value: number;
  @IsBoolean()
  @IsOptional()
  readonly active?: boolean;
  @IsEnum(AssetCategory)
  @IsNotEmpty()
  readonly category: AssetCategory;
}
