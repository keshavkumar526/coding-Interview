// THIS FILE IS JUST TO SHOW YOU Q/A

/*

Q1. TO GET 2ND HIGHEST SALARY
-> my answer 
SELECT * FROM employees e
WHERE e.salary < (SELECT e.salary FROM employees e
ORDER BY e.salary DESC
LIMIT 1)
ORDER BY e.salary DESC
LIMIT 1
more good answer

Q2. TO GET nth HIGHEST SALARY


Q3. Employees Who Earn More Than Their Manager
SELECT 
	e1.name AS name,
    e2.name AS namemgr,
    	e1.salary AS emp,
    e2.salary As mgr
FROM employees e1
LEFT JOIN employees e2
	ON e2.id  = e1.manager_id
WHERE e1.salary < e2.salary





*/



/*
1ST QUESTION
SELECT MAX(e.salary) FROM employees e
WHERE e.salary < (SELECT MAX(e.salary) FROM employees e) but if we wanteed whole data of user in this ?

2ND QUESTION
I DIDN'T UNDERSTOOD THE QUERY 
SELECT DISTINCT salary
FROM employees e1
WHERE 2 = (
    SELECT COUNT(DISTINCT salary) 
  FROM employees e2 
  WHERE e2.salary > e1.salary
);
(Tests: correlated subqueries, ranking without window functions)

ALTHOUGH I TRIED TO SOLVE THIS BY 
-- nth highest salary
SELECT MAX(e.salary) FROM employees e
WHERE e.salary < (SELECT (e1.salary) FROM employees e1 ORDER BY e1.salary DESC LIMIT 1 OFFSET 2)
ALSO WHAT ARE WINDOW FUNCTION ?



*/