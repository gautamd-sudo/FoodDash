import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema()
export class ModifierOption {
  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: Number, required: true })
  price: number;

  @Prop({ type: Boolean, default: true })
  isAvailable: boolean;
}

const ModifierOptionSchema = SchemaFactory.createForClass(ModifierOption);

@Schema()
export class ModifierGroup {
  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: Boolean, default: false })
  isRequired: boolean;

  @Prop({ type: Number, default: 0 })
  minSelections: number;

  @Prop({ type: Number, default: 1 })
  maxSelections: number;

  @Prop({ type: [ModifierOptionSchema], default: [] })
  options: ModifierOption[];
}

const ModifierGroupSchema = SchemaFactory.createForClass(ModifierGroup);

@Schema({ timestamps: true })
export class MenuItemDocument extends Document {
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'RestaurantDocument', required: true })
  restaurantId: MongooseSchema.Types.ObjectId;

  @Prop({ type: String, required: true })
  name: string;

  @Prop({ type: String, required: true })
  description: string;

  @Prop({ type: Number, required: true })
  price: number;

  @Prop({ type: String, required: true })
  imageUrl: string;

  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'MenuCategoryDocument', required: true })
  category: MongooseSchema.Types.ObjectId;

  @Prop({ type: Boolean, default: true })
  isAvailable: boolean;

  @Prop({ type: Number, default: 15 })
  preparationTimeMinutes: number;

  @Prop({ type: Object, default: {} })
  nutritionalInfo: {
    calories?: number;
    protein?: number;
    carbs?: number;
    fats?: number;
  };

  @Prop({ type: [ModifierGroupSchema], default: [] })
  variants: ModifierGroup[]; // e.g. Size: Small/Large

  @Prop({ type: [ModifierGroupSchema], default: [] })
  addons: ModifierGroup[]; // e.g. Extra Cheese
}

export const MenuItemSchema = SchemaFactory.createForClass(MenuItemDocument);

// Performance Indexes
MenuItemSchema.index({ restaurantId: 1, isAvailable: 1 });
MenuItemSchema.index({ categoryId: 1 });
export type MenuItemDocumentType = MenuItemDocument & Document;
