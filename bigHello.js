// This file has intentional issues for bot testing

function calculateTotal(items) {
    var total = 0;  // ❌ Should use const/let
    
    for (var i = 0; i < items.length; i++) {  // ❌ Should use for...of or forEach
      total += items[i].price
    }
    
    return total  // ❌ Missing semicolon
  }
  
  function processUser(user) {
    console.log(user.name)  // ❌ Console.log in production code
    
    if (user.age > 18) {
      var isAdult = true  // ❌ var instead of const
    }
    
    return isAdult  // ❌ Variable might not be defined
  }
  
  // ❌ Unused function
  function unusedHelper() {
    return "this is never called";
  }
  
  module.exports = { calculateTotal, processUser };
  Expected Bot Comments:
  
  🔴 Use const or let instead of var
  🟡 Remove console.log statements
  🟡 Missing semicolons
  🟡 Variable might be undefined outside block scope
  💡 Use modern array methods (forEach, map)
  💡 Remove unused functions
  📝 VERSION 2: Security Issues (Intermediate Level)
  File: test-security.js
  
  const express = require('express');
  const app = express();
  
  // ❌ Security issues!
  app.get('/user/:id', (req, res) => {
    const userId = req.params.id;
    
    // ❌ SQL Injection vulnerability
    const query = `SELECT * FROM users WHERE id = ${userId}`;
    
    // ❌ No input validation
    db.query(query, (err, results) => {
      if (err) throw err;  // ❌ Exposing error details
      
      // ❌ Sending sensitive data
      res.json({
        user: results[0],
        password: results[0].password,  // ❌ Never send passwords!
        ssn: results[0].ssn
      });
    });
  });
  
  // ❌ Hardcoded credentials
  const API_KEY = "sk-1234567890abcdef";
  const DB_PASSWORD = "admin123";
  
  // ❌ eval() is dangerous
  function executeCode(code) {
    return eval(code);
  }
  
  module.exports = app;