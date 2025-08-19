// MongoDB CRUD Operations Script
// This script performs all required operations for the contact database

// 1. Switch to database
use contact

// 2. Create collection contactlist (optional, auto-created on insert)
db.createCollection("contactlist")

// 3. Insert documents into contactlist
db.contactlist.insertMany([
    { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
    { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
    { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
    { lastName: "Alex", firstName: "brown", age: 4 },
    { lastName: "Denzel", firstName: "Washington", age: 3 }
])

// 4. Display all contacts list
print("=== All Contacts List ===")
db.contactlist.find().forEach(printjson)

// 5. Display information about one person using ID
var person = db.contactlist.findOne({firstName: "Moris"})
print("=== One Person by ID ===")
if (person) {
    db.contactlist.find({_id: person._id}).forEach(printjson)
}

// 6. Display contacts with age > 18
print("=== Contacts with age > 18 ===")
db.contactlist.find({age: {$gt: 18}}).forEach(printjson)

// 7. Display contacts with age > 18 and name containing "ah"
print("=== Contacts with age > 18 and name containing 'ah' ===")
db.contactlist.find({
    age: {$gt: 18},
    $or: [
        {firstName: {$regex: "ah", $options: "i"}},
        {lastName: {$regex: "ah", $options: "i"}}
    ]
}).forEach(printjson)

// 8. Change first name from "Seif" to "Anis" for Kefi Seif
print("=== Updating Kefi Seif to Kefi Anis ===")
var result = db.contactlist.updateOne(
    {lastName: "Kefi", firstName: "Seif"},
    {$set: {firstName: "Anis"}}
)
printjson(result)

// 9. Delete contacts aged under 5
print("=== Deleting contacts aged under 5 ===")
var deleted = db.contactlist.deleteMany({age: {$lt: 5}})
printjson(deleted)

// 10. Display final contacts list
print("=== Final Contacts List ===")
db.contactlist.find().forEach(printjson)
