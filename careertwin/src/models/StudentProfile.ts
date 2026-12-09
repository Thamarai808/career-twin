import mongoose, { Schema, Document } from 'mongoose';

export interface IStudentProfile extends Document {
  userId: mongoose.Types.ObjectId;
  personalInfo: {
    fullName: string;
    dateOfBirth?: Date;
    location?: string;
    profilePhoto?: string;
  };
  education: {
    college: string;
    university: string;
    degree: string;
    department: string;
    graduationYear: number;
    cgpa?: number;
    currentSemester?: number;
  };
  interests: string[];
  careerGoal?: string;
  bio?: string;
  profileCompletion: number;
  assessmentStatus: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED';
  assessmentAnswers: Record<string, string>;
  assessmentScore: number;
}

const StudentProfileSchema: Schema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
    personalInfo: {
      fullName: { type: String, required: true },
      dateOfBirth: Date,
      location: String,
      profilePhoto: String,
    },
    education: {
      college: { type: String, required: true },
      university: { type: String, required: true },
      degree: { type: String, required: true },
      department: { type: String, required: true },
      graduationYear: { type: Number, required: true },
      cgpa: Number,
      currentSemester: Number,
    },
    interests: [String],
    careerGoal: String,
    bio: String,
    profileCompletion: { type: Number, default: 0 },
    assessmentStatus: { type: String, enum: ['PENDING', 'IN_PROGRESS', 'COMPLETED'], default: 'PENDING' },
    assessmentAnswers: { type: Schema.Types.Mixed, default: {} },
    assessmentScore: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.models.StudentProfile || mongoose.model<IStudentProfile>('StudentProfile', StudentProfileSchema);
