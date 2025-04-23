import { BadRequestException, Injectable, InternalServerErrorException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, MongooseError, Error } from 'mongoose';
import { CreateAssetDto } from './dto/create-assets.dto';
import { UpdateAssetDto } from './dto/update-assets.dto';
import { Asset } from './schemas/assets.schema';

@Injectable()
export class AssetsService {
  constructor(@InjectModel(Asset.name) private readonly assetModel: Model<Asset>) {}

  async create(createAssetDto: CreateAssetDto): Promise<Asset> {
    createAssetDto.createdAt = new Date();
    createAssetDto.updatedAt = new Date();
    try {
      const createdAsset = await this.assetModel.create(createAssetDto);
      return createdAsset;
    } catch (error) {
      // if (error instanceof MongooseError) {
        throw new BadRequestException(`Validation failed: ${error.toString()}`)
      // }

      // throw new InternalServerErrorException(error.toString())
    }
  }

  async findAll(): Promise<Asset[]> {
    return this.assetModel.find().exec();
  }

  async findOne(id: string): Promise<Asset> {
    return this.assetModel.findOne({ _id: id }).exec();
  }

  async update(id: string, updateAssetDto: UpdateAssetDto): Promise<Asset> {
    updateAssetDto.updatedAt = new Date();
    try {
      const updatedAsset = await this.assetModel
      .findByIdAndUpdate({ _id: id }, updateAssetDto, { new: true })
      .exec();
      return updatedAsset;
    } catch (error) {
      // if (error instanceof MongooseError) {
        throw new BadRequestException(`Validation failed: ${error.toString()}`)
      // }
      // throw new InternalServerErrorException(error.toString())
    }
  }

  async delete(id: string): Promise<Asset> {
    const deletedAsset = await this.assetModel
      .findByIdAndDelete({ _id: id })
      .exec();
    return deletedAsset;
  }
}
