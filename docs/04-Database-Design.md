# 4. Database Design

The system uses MongoDB to store the digital twin representations.

## Key Collections

### 1. `users`
- `_id`: ObjectId
- `name`: String
- `email`: String (Unique)
- `passwordHash`: String
- `role`: String ('student', 'admin')

### 2. `studentprofiles`
- `userId`: ObjectId (Ref: users)
- `personalInfo`: Object (DOB, Location)
- `education`: Object (Degree, College, CGPA)
- `careerGoal`: String
- `profileCompletion`: Number

### 3. `skills`
- `userId`: ObjectId
- `name`: String
- `category`: String
- `proficiency`: String

### 4. `projects`
- `userId`: ObjectId
- `title`: String
- `technologies`: Array of Strings
- `difficulty`: String
