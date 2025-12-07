const express = require('express');
const mongoose = require("mongoose");
const {graphqlHTTP} = require('express-graphql')
const app = express();
const demo_schema =require('./schema/schema')
const schema =require('./schema/index')

// 1️⃣ CONNECT TO MONGODB
mongoose.connect("mongodb://127.0.0.1:27017/graphqldb")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ Error:", err));

app.use('/graphql',graphqlHTTP({
  schema,
  graphiql:true
}));




app.listen(4000, ()=>{
  console.log('--Server is listining on 4000--');
})