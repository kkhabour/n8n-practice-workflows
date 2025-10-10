// ❌ Too many nested blocks
function processData(data) {
  if (data) {
    if (data.users) {
      if (data.users.length > 0) {
        for (let i = 0; i < data.users.length; i++) {
          if (data.users[i].active) {
            if (data.users[i].role === "admin") {
              console.log("Admin user found"); // ❌ Deep nesting (6 levels)
            }
          }
        }
      }
    }
  }
}

// ❌ Function too long (>50 lines)
function megaFunction(x, y, z, a, b, c, d, e) {
  // ❌ Too many parameters
  let result = 0;

  // ... 50+ lines of code ...

  if (x > 0) {
    result += x * 2;
  }
  if (y > 0) {
    result += y * 3;
  }
  // ❌ Repetitive code
  if (z > 0) {
    result += z * 4;
  }
  if (a > 0) {
    result += a * 5;
  }
  // ... more repetition ...

  return result;
}

// ❌ Magic numbers everywhere
function calculatePrice(quantity) {
  if (quantity > 100) {
    return quantity * 9.99 * 0.8; // ❌ What do these numbers mean?
  } else if (quantity > 50) {
    return quantity * 9.99 * 0.9;
  } else {
    return quantity * 9.99;
  }
}

// ❌ No error handling
async function fetchData(url) {
  const response = await fetch(url);
  return response.json(); // ❌ What if response is not OK?
}

module.exports = { processData, megaFunction, calculatePrice, fetchData };
