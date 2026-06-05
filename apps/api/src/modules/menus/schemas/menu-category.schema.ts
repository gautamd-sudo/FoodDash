import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({ timestamps: true })
export class MenuCategoryDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'RestaurantDocument', required: true })
  restaurantId: MongooseSchema.Types.ObjectId;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String })
  description: string;

  @Prop({ type: Number, default: 0 })
  sortOrder: number;

  @Prop({ type: Boolean, default: true })
  isActive: boolean;
}

export const MenuCategorySchema = SchemaFactory.createForClass(MenuCategoryDocument);
export type MenuCategoryDocumentType = MenuCategoryDocument & Document;
