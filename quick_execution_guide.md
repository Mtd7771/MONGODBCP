# Quick Execution Guide - MongoDB CRUD Operations

## 🚀 Ready-to-Use Files

You now have 3 files ready for completing your MongoDB CRUD operations task:

1. **mongo_crud_operations.js** - Complete JavaScript script for MongoDB shell
2. **step_by_step_guide.md** - Detailed step-by-step instructions
3. **quick_execution_guide.md** - This quick reference

## ⚡ Quick Start (2 minutes)

### Option 1: MongoDB Shell (Recommended)
```bash
# Start MongoDB shell
mongosh

# Copy and paste these commands one by one:
use contact
db.createCollection("contactlist")
db.contactlist.insertMany([
    {lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26},
    {lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15},
    {lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40},
    {lastName: "Alex", firstName: "brown", age: 4},
    {lastName: "Denzel", firstName: "Washington", age: 3}
])
```

### Option 2: Run Complete Script
```bash
mongosh < mongo_crud_operations.js
```

## 📸 Screenshot Checklist

Take screenshots at these stages:
- [ ] After creating database
- [ ] After inserting documents
- [ ] Display all contacts
- [ ] Display one person by ID
- [ ] Display age > 18 contacts
- [ ] Display age > 18 with "ah" in name
- [ ] After updating Kefi Seif → Kefi Anis
- [ ] After deleting contacts < 5 years
- [ ] Final contacts list

## ✅ Verification Commands
```javascript
// Check everything worked
use contact
show collections
db.contactlist.countDocuments()
db.contactlist.find().pretty()
```

## 🎯 Task Completion
After following these steps and taking screenshots, you'll have successfully completed all required MongoDB CRUD operations!
