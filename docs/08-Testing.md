# 8. Testing

## Types of Testing
- **Unit Testing:** Individual components (e.g., RadarChart, Buttons) are tested for rendering.
- **Integration Testing:** API routes are tested using Postman/Thunder Client to ensure they read/write correctly from MongoDB.
- **System Testing:** The entire flow from Registration -> Onboarding -> Dashboard -> AI analysis is tested manually.

## Security Testing
- JWT tokens are verified for expiry and tampering.
- Password hashing is verified via bcrypt comparisons.
