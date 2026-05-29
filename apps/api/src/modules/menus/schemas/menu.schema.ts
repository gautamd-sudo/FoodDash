import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema()
export class ModifierOption {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  price: number;

  @Prop({ default: true })
  isAvailable: boolean;
}

const ModifierOptionSchema = SchemaFactory.createForClass(ModifierOption);

@Schema()
export class ModifierGroup {
  @Prop({ required: true })
  name: string;

  @Prop({ default: false })
  isRequired: boolean;

  @Prop({ default: 0 })
  minSelections: number;

  @Prop({ default: 1 })
  maxSelections: number;

  @Prop({ type: [ModifierOptionSchema], default: [] })
  options: ModifierOption[];
}

const ModifierGroupSchema = SchemaFactory.createForClass(ModifierGroup);

@Schema({ timestamps: true })
export class MenuItemDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'RestaurantDocument', required: true })
  restaurantId: MongooseSchema.Types.ObjectId;

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  description: string;

  @Prop({ required: true })
  price: number;

  @Prop({ required: true })
  imageUrl: string;

  @Prop({ required: true })
  category: string;

  @Prop({ default: true })
  isAvailable: boolean;

  @Prop({ type: [ModifierGroupSchema], default: [] })
  modifiers: ModifierGroup[];
}

export const MenuItemSchema = SchemaFactory.createForClass(MenuItemDocument);
export type MenuItemDocumentType = MenuItemDocument & Document;
