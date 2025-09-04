# TODO: Adding Email, Phone Number, and Date of Birth Fields

## Completed Tasks:
- [x] Updated MongoDB schema in server/index.js to include email, phoneNumber, and dob fields
- [x] Updated POST endpoint to handle new fields with email validation
- [x] Updated PUT endpoint to handle new fields with email validation
- [x] Updated React state management for form and editForm to include new fields
- [x] Updated form validation to include all required fields
- [x] Added email format validation
- [x] Added error handling for duplicate emails
- [x] Added new form fields in the add student form (email, phone, dob)
- [x] Updated table headers to include new columns
- [x] Added display and edit fields for new columns in table

## Pending Tasks:
- [ ] Test the application to ensure all CRUD operations work correctly
- [ ] Verify data is properly saved and retrieved from MongoDB
- [ ] Check if any styling adjustments are needed for the new fields

## Testing Steps:
1. Start the server: `cd server && npm start`
2. Start the client: `cd client && npm start`
3. Test adding a new student with all fields
4. Test editing an existing student
5. Test validation (empty fields, invalid email format)
6. Test duplicate email error handling
7. Verify data persistence in MongoDB

## Notes:
- Email field is required and must be unique
- Email format validation uses regex pattern
- Date of Birth is stored as Date type in MongoDB
- Phone number is stored as String type
- All new fields are required in the form validation
