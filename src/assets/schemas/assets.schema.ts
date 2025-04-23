import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { AssetCategory } from '../enums/asset-category.enum';

export type AssetDocument = HydratedDocument<Asset>;

@Schema()
export class Asset {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  value: number;

  @Prop({
    required: true,
    type: String,
    enum: {
      values: Object.values(AssetCategory),
      message: ` value '{VALUE}' is not supported`,
    },
  })
  category: AssetCategory;
  
  @Prop({ default: true })
  active?: boolean;

  @Prop()
  createdAt?: Date;

  @Prop()
  updatedAt?: Date;
}

export const AssetSchema = SchemaFactory.createForClass(Asset);
