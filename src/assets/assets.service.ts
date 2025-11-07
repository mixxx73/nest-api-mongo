import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateAssetDto } from './dto/create-assets.dto';
import { UpdateAssetDto } from './dto/update-assets.dto';
import { Asset } from './schemas/assets.schema';

@Injectable()
export class AssetsService {
  constructor(@InjectModel(Asset.name) private readonly assetModel: Model<Asset>) {}

  async create(createAssetDto: CreateAssetDto): Promise<Asset> {
    try {
      const createdAsset = await this.assetModel.create(createAssetDto);
      return createdAsset;
    } catch (error) {
      if (error && (error.name === 'ValidationError' || error.name === 'CastError')) {
        throw new BadRequestException(`Validation failed: ${String(error)}`);
      }
      throw new InternalServerErrorException(String(error));
    }
  }

  async findAll(): Promise<Asset[]> {
    return this.assetModel.find().lean().exec();
  }

  async findOne(id: string): Promise<Asset> {
    const doc = await this.assetModel.findById(id).lean().exec();
    if (!doc) {
      throw new NotFoundException('Asset not found');
    }
    return doc as unknown as Asset;
  }

  async update(id: string, updateAssetDto: UpdateAssetDto): Promise<Asset> {
    try {
      const updatedAsset = await this.assetModel
        .findByIdAndUpdate(id, updateAssetDto, { new: true, runValidators: true })
        .lean()
        .exec();
      if (!updatedAsset) {
        throw new NotFoundException('Asset not found');
      }
      return updatedAsset as unknown as Asset;
    } catch (error) {
      if (error && (error.name === 'ValidationError' || error.name === 'CastError')) {
        throw new BadRequestException(`Validation failed: ${String(error)}`);
      }
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new InternalServerErrorException(String(error));
    }
  }

  async delete(id: string): Promise<Asset> {
    const deletedAsset = await this.assetModel.findByIdAndDelete(id).exec();
    if (!deletedAsset) {
      throw new NotFoundException('Asset not found');
    }
    return deletedAsset as unknown as Asset;
  }
}
