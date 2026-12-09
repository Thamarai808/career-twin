import mongoose, { Schema, Document } from 'mongoose';

export interface ICareer extends Document {
  name: string;
  description: string;
  requiredSkills: {
    skill: string;
    weight: number; // e.g., 1 to 10
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const CareerSchema: Schema = new Schema(
  {
    name: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    requiredSkills: [
      {
        skill: { type: String, required: true },
        weight: { type: Number, required: true, min: 1, max: 10 },
      },
    ],
  },
  { timestamps: true }
);

export default mongoose.models.Career || mongoose.model<ICareer>('Career', CareerSchema);
