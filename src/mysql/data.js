// THIS FILE JUST CAPTURING QUERY TO INSERT DATA FOR Q/A

/*
-- Departments
CREATE TABLE departments (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100)
);

INSERT INTO departments (name) VALUES
('Engineering'), ('HR'), ('Finance');

-- Employees
CREATE TABLE employees (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  salary INT,
  department_id INT,
  manager_id INT NULL,
  FOREIGN KEY (department_id) REFERENCES departments(id),
  FOREIGN KEY (manager_id) REFERENCES employees(id)
);

INSERT INTO employees (name, salary, department_id, manager_id) VALUES
('Alice', 90000, 1, NULL),   -- Alice is a manager
('Bob', 70000, 1, 1),
('Charlie', 60000, 1, 1),
('Diana', 75000, 2, NULL),   -- Diana is a manager
('Eva', 50000, 2, 4),
('Frank', 80000, 3, NULL),   -- Frank is a manager
('Grace', 55000, 3, 6);


CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100),
  email VARCHAR(100),
  gender CHAR(1)
);

INSERT INTO users (name, email, gender) VALUES
('John', 'john@example.com', 'M'),
('Jane', 'jane@example.com', 'F'),
('Mike', 'mike@example.com', 'M'),
('Jane Clone', 'jane@example.com', 'F'), -- duplicate email
('Sam', 'sam@example.com', 'M');


-- Customers
CREATE TABLE customers (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100)
);

INSERT INTO customers (name) VALUES
('Customer A'), ('Customer B'), ('Customer C');

-- Orders
CREATE TABLE orders (
  id INT PRIMARY KEY AUTO_INCREMENT,
  customer_id INT,
  order_date DATE,
  FOREIGN KEY (customer_id) REFERENCES customers(id)
);

INSERT INTO orders (customer_id, order_date) VALUES
(1, '2023-01-01'),
(1, '2023-01-05'),
(2, '2023-01-03'),
(2, '2023-01-07'),
(3, '2023-01-10'),
(NULL, '2023-01-12'); -- order without customer

*/