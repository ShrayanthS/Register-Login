const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

async function runExample() {
  const password = "mySecret123";

  const hashed = await bcrypt.hash(password, 12);
  console.log("Hashed Password:", hashed);

  const isMatch = await bcrypt.compare("mySecret123", hashed);
  console.log("Password Match:", isMatch);

  const wrongMatch = await bcrypt.compare("wrongPassword", hashed);
  console.log("Wrong Password Match:", wrongMatch);

  if (isMatch) {
    const user = { _id: "12345", email: "test@example.com" };
    const token = jwt.sign({ id: user._id }, "secretKey", { expiresIn: "1h" });
    console.log("JWT Token:", token);
  }
}

runExample();