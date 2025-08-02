const express = require('express');
const app = express();

const PORT = 8080;  // default port for unsecured server 
app.use(express.static("frontend")); // It tells your Express app to serve static files (like HTML, CSS, JS, images) from the public directory.
// express.static() is built-in middleware.
// 	•	It serves files as-is from the specified folder.
// 	•	No route handler (app.get) is needed.

app.listen(PORT,()=>{
    console.log(`sever is listening on port ${PORT}`);
})


