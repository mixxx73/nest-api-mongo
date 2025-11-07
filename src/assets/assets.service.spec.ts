import { getModelToken } from '@nestjs/mongoose';
import { Test, TestingModule } from '@nestjs/testing';
import { Model, Types } from 'mongoose';
import { AssetsService } from './assets.service';
import { CreateAssetDto } from './dto/create-assets.dto';
import { Asset } from './schemas/assets.schema';
import { AssetCategory } from './enums/asset-category.enum';

const assetModelMock = {
  create: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
  findByIdAndUpdate: jest.fn(),
  findByIdAndDelete: jest.fn(),
};

describe('AssetsService', () => {
  let service: AssetsService;
  let model: jest.Mocked<Model<Asset>>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AssetsService,
        {
          provide: getModelToken('Asset'),
          useValue: assetModelMock,
        },
      ],
    }).compile();

    service = module.get(AssetsService);
    model = module.get(getModelToken('Asset'));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should insert a new asset', async () => {
      const mockedAsset: CreateAssetDto = {
        name: 'Asset #1',
        category: AssetCategory.CRYPTO,
        value: 1000,
      };
      model.create.mockResolvedValueOnce(mockedAsset as any);

      const createAssetDto = {
        name: 'Asset #1',
        category: AssetCategory.CRYPTO,
        value: 1000,
      };
      const result = await service.create(createAssetDto);

      expect(result).toEqual(mockedAsset);
      expect(model.create).toHaveBeenCalledWith(createAssetDto);
    });
  });

  describe('findAll', () => {
    it('should return all assets', async () => {
      const mockedAssets = [
        {
          name: 'Asset #1',
          category: AssetCategory.CRYPTO,
          value: 1000,
          },
        {
          name: 'Asset #2',
          category: AssetCategory.CRYPTO,
          value: 2000,
          },
      ];
      model.find.mockReturnValueOnce({
        lean: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValueOnce(mockedAssets),
        }),
      } as any);

      const result = await service.findAll();

      expect(result).toEqual(mockedAssets);
      expect(model.find).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return one asset', async () => {
      const mockedAsset = {
        name: 'Asset #1',
        category: AssetCategory.CRYPTO,
        value: 1000,
      };
      model.findById = jest.fn().mockReturnValueOnce({
        lean: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValueOnce(mockedAsset),
        }),
      } as any);

      const id = new Types.ObjectId().toString();
      const result = await service.findOne(id);

      expect(result).toEqual(mockedAsset);
      expect(model.findById).toHaveBeenCalledWith(id);
    });
  });

  describe('update', () => {
    it('should update a asset', async () => {
      const mockedAsset = {
        name: 'Asset #1',
        category: AssetCategory.CRYPTO,
        value: 1000,
      };
      model.findByIdAndUpdate.mockReturnValueOnce({
        lean: jest.fn().mockReturnValue({
          exec: jest.fn().mockResolvedValueOnce(mockedAsset),
        }),
      } as any);

      const id = new Types.ObjectId().toString();
      const updateAssetDto = {
        name: 'Asset #1',
        category: AssetCategory.CRYPTO,
        value: 1000,
      };
      const result = await service.update(id, updateAssetDto);

      expect(result).toEqual(mockedAsset);
      expect(model.findByIdAndUpdate).toHaveBeenCalledWith(
        id,
        updateAssetDto,
        { new: true, runValidators: true },
      );
    });
  });

  describe('delete', () => {
    it('should delete a asset', async () => {
      const mockedAsset = {
        name: 'Asset #1',
        category: AssetCategory.CRYPTO,
        value: 1000,
      };
      model.findByIdAndDelete.mockReturnValueOnce({
        exec: jest.fn().mockResolvedValueOnce(mockedAsset),
      } as any);

      const id = new Types.ObjectId().toString();
      const result = await service.delete(id);

      expect(result).toEqual(mockedAsset);
      expect(model.findByIdAndDelete).toHaveBeenCalledWith(id);
    });
  });
});
