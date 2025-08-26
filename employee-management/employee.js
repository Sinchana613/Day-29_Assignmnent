import mysql from "mysql2/promise";

async function main() {
  const connection = await mysql.createConnection({
    host: "localhost",
    user: "root",      
    password: "sinch613",      
    database: "employeeDB"
  });

  console.log("Connected to MySQL");

  // Insert employee
  await connection.execute(
    "INSERT INTO employees (name, email, department) VALUES (?, ?, ?)",
    ["Bob", "bob@example.com", "Finance"]
  );
  console.log("Employee Added");

  // Fetch all employees
  const [rows] = await connection.execute("SELECT * FROM employees");
  console.log("Employees:", rows);

  // Update employee
  await connection.execute(
    "UPDATE employees SET department=? WHERE email=?",
    ["Finance", "alice@example.com"]
  );
  console.log("Employee Updated");

  // Delete employee
  await connection.execute(
    "DELETE FROM employees WHERE email=?",
    ["alice@example.com"]
  );
  console.log("Employee Deleted");

  await connection.end();
}

main();
