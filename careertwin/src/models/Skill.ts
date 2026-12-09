import mongoose, { Schema, Document } from 'mongoose';

export interface ISkill extends Document {
  userId: mongoose.Types.ObjectId;
  name: string;
  category: string;
  proficiency: 'Beginner' | 'Intermediate' | 'Advanced';
  assessmentScore?: number;
  verified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SkillSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    proficiency: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], required: true },
    assessmentScore: { type: Number, min: 0, max: 100 },
    verified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.Skill || mongoose.model<ISkill>('Skill', SkillSchema);
