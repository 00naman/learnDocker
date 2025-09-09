const express = require('express');
const cors = require('cors');

const app  = express();

// app.use(cors({origin: ['http://localhost:8080']}));

app.get('/api/node/profile', (req,res)=>{
    res.json({backend:"nodejs", name: 'Naman Kumar', phone: '8296354888'});
})


const PORT = 5000;
app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})