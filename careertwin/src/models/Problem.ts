import mongoose, { Schema, Document } from 'mongoose';

export interface IProblem extends Document {
  title: string;
  slug: string;
  description: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  topicTags: string[];
  examples: {
    input: string;
    output: string;
    explanation?: string;
  }[];
  constraints: string[];
  hiddenTests: {
    input: string;
    output: string;
  }[];
  starterCode: Record<string, string>; // Language -> Starter Code
  solutions: Record<string, string>; // Language -> Solution Code (for testing/reference)
  published: boolean;
}

const ProblemSchema: Schema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    difficulty: { type: String, enum: ['EASY', 'MEDIUM', 'HARD'], required: true },
    topicTags: [{ type: String }],
    examples: [
      {
        input: { type: String, required: true },
        output: { type: String, required: true },
        explanation: String,
      },
    ],
    constraints: [{ type: String }],
    hiddenTests: [
      {
        input: { type: String, required: true },
        output: { type: String, required: true },
      },
    ],
    starterCode: { type: Schema.Types.Mixed, default: {} },
    solutions: { type: Schema.Types.Mixed, default: {} },
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.Problem || mongoose.model<IProblem>('Problem', ProblemSchema);
