# MongoDB CRUD Operations - Step by Step Guide

## Prerequisites
1. Ensure MongoDB is installed and running
2. Open MongoDB shell or use MongoDB Compass

## Steps to Execute

### Step 1: Start MongoDB Shell
```bash
mongosh
```

### Step 2: Execute the Script
Option 1: Copy and paste commands one by one
Option 2: Save the script and run:
```bash
mongosh < mongo_crud_operations.js
```

### Step 3: Take Screenshots at Each Stage
1. After creating database and collection
2. After inserting documents
3. After each query/display operation
4. After update operations
5. After delete operations
6. Final result

## Individual Commands (for manual execution)

### 1. Create Database
```javascript
use contact
```

### 2. Create Collection
```javascript
db.createCollection("contactlist")
```

### 3. Insert Documents
```javascript
db.contactlist.insertMany([
    {lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26},
    {lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15},
    {lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40},
    {lastName: "Alex", firstName: "brown", age: 4},
    {lastName: "Denzel", firstName: "Washington", age: 3}
])
```

### 4. Display All Contacts
```javascript
db.contactlist.find().pretty()
```

### 5. Display One Person by ID
```javascript
var person = db.contactlist.findOne({firstName: "Moris"})
db.contactlist.find({_id: person._id}).pretty()
```

### 6. Display Contacts Age > 18
```javascript
db.contactlist.find({age: {$gt: 18}}).pretty()
```

### 7. Display Contacts Age > 18 with "ah" in name
```javascript
db.contactlist.find({
    age: {$gt: 18},
    $or: [
        {firstName: {$regex: "ah", $options: "i"}},
        {lastName: {$regex: "ah", $options: "i"}}
    ]
}).pretty()
```

### 8. Update Kefi Seif to Kefi Anis
```javascript
db.contactlist.updateOne(
    {lastName: "Kefi", firstName: "Seif"},
    {$set: {firstName: "Anis"}}
)
```

### 9. Delete Contacts Under 5
```javascript
db.contactlist.deleteMany({age: {$lt: 5}})
```

### 10. Final Display
```javascript
db.contactlist.find().pretty()
```

## Verification Commands
```javascript
// Check database exists
show dbs

// Check collection exists
show collections

// Check document count
db.contactlist.countDocuments()
