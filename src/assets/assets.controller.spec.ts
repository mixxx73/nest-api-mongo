import { Test, TestingModule } from '@nestjs/testing';
import { Types } from 'mongoose';
import { AssetsController } from './assets.controller';
import { AssetsService } from './assets.service';
import { CreateAssetDto } from './dto/create-assets.dto';
import { UpdateAssetDto } from './dto/update-assets.dto';
import { AssetCategory } from './enums/asset-category.enum';

const assetsServiceMock = {
  create: jest.fn(),
  findAll: jest.fn(),
  findOne: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
};

describe('AssetsController', () => {
  let controller: AssetsController;
  let service: jest.Mocked<AssetsService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AssetsController],
      providers: [
        {
          provide: AssetsService,
          useValue: assetsServiceMock,
        },
      ],
    }).compile();

    controller = module.get(AssetsController);
    service = module.get(AssetsService);
  });

  describe('create', () => {
    it('should create a new asset', async () => {
      const mockedAssets = {
        _id: new Types.ObjectId(),
        name: 'Asset #1',
        category: AssetCategory.CRYPTO,
        value: 1000,
        active: true,
      };
      service.create.mockResolvedValueOnce(mockedAssets);

      const createAssetDto: CreateAssetDto = {
        name: 'Asset #1',
        category: AssetCategory.CRYPTO,
        value: 1000,
        active: true,
      };
      const result = await controller.create(createAssetDto);

      expect(result).toEqual(mockedAssets);
      expect(service.create).toHaveBeenCalledWith(createAssetDto);
    });
  });

  describe('findAll', () => {
    it('should return an array of assets', async () => {
      const mockedAssets = [
        {
          _id: new Types.ObjectId(),
          name: 'Asset #1',
          category: AssetCategory.CRYPTO,
          value: 1000,
        },
        {
          _id: new Types.ObjectId(),
          name: 'Asset #2',
          category: AssetCategory.CRYPTO,
          value: 1000,
        },
        {
          _id: new Types.ObjectId(),
          name: 'Asset #3',
          category: AssetCategory.CRYPTO,
          value: 1000,
        },
      ];
      service.findAll.mockResolvedValueOnce(mockedAssets);

      const result = await controller.findAll();

      expect(result).toEqual(mockedAssets);
      expect(service.findAll).toHaveBeenCalled();
    });
  });

  describe('findOne', () => {
    it('should return a single asset', async () => {
      const mockedAssets = {
        _id: new Types.ObjectId(),
        name: 'Asset #1',
        category: AssetCategory.CRYPTO,
        value: 1000,
      };
      service.findOne.mockResolvedValueOnce(mockedAssets);

      const id = new Types.ObjectId().toString();
      const result = await controller.findOne(id);

      expect(result).toEqual(mockedAssets);
      expect(service.findOne).toHaveBeenCalledWith(id);
    });
  });

  describe('update', () => {
    it('should update a single asset', async () => {
      const mockedAssets = {
        _id: new Types.ObjectId(),
        name: 'Asset #1',
        category: AssetCategory.CRYPTO,
        value: 1000,
      };
      service.update.mockResolvedValueOnce(mockedAssets);

      const id = new Types.ObjectId().toString();
      const updateAssetDto: UpdateAssetDto = {
        name: 'Asset #1',
        category: AssetCategory.CRYPTO,
        value: 4,
      };
      const result = await controller.update(id, updateAssetDto);

      expect(result).toEqual(mockedAssets);
      expect(service.update).toHaveBeenCalledWith(id, updateAssetDto);
    });
  });

  describe('delete', () => {
    it('should delete a single asset', async () => {
      const mockedAssets = {
        _id: new Types.ObjectId(),
        name: 'Asset #1',
        category: AssetCategory.CRYPTO,
        value: 1000,
      };
      service.delete.mockResolvedValueOnce(mockedAssets);

      const id = new Types.ObjectId().toString();
      const result = await controller.delete(id);

      expect(result).toBeUndefined();
      expect(service.delete).toHaveBeenCalledWith(id);
    });
  });
});
