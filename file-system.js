// Exercise 3: File system operations
const fs = require('fs');

// First, create welcome.txt with "Hello Node"
fs.writeFile('welcome.txt', 'Hello Node', (err) => {
  if (err) {
    console.error('Error creating file:', err);
    return;
  }
  console.log('welcome.txt created successfully!');
  
  // Second, read and log data from welcome.txt
  fs.readFile('welcome.txt', 'utf8', (err, data) => {
    if (err) {
      console.error('Error reading file:', err);
      return;
    }
    console.log('Content of welcome.txt:', data);
  });
});
