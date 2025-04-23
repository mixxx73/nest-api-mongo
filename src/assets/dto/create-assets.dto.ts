import { IsString, IsNotEmpty, IsNumber, IsBoolean, IsEnum, IsOptional } from 'class-validator';
import { AssetCategory } from '../enums/asset-category.enum';


export class CreateAssetDto {
  @IsString()
  @IsNotEmpty()
  readonly name: string;
  @IsNumber()
  @IsNotEmpty()
  readonly value: number;
  @IsBoolean()
  @IsNotEmpty()
  readonly active?: boolean;
  @IsEnum(AssetCategory)
  @IsNotEmpty()
  readonly category: string;
  createdAt?: Date;
  updatedAt?: Date;
}
