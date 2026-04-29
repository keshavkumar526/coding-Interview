SELECT 
    l1.user_id,
    YEAR(l1.login_date) AS year,
    MONTH(l1.login_date) AS month_num,
    MONTHNAME(l1.login_date) AS month_name,
    COUNT(*) AS current_month_count,
    (
      SELECT COUNT(*) 
      FROM logins l2
      WHERE l2.user_id = l1.user_id
        AND YEAR(l2.login_date) = YEAR(DATE_SUB(l1.login_date, INTERVAL 1 MONTH))
        AND MONTH(l2.login_date) = MONTH(DATE_SUB(l1.login_date, INTERVAL 1 MONTH))
    ) AS previous_month_count
FROM logins l1
GROUP BY l1.user_id, year, month_num, month_name
ORDER BY l1.user_id, year, month_num;


SELECT 
    l1.user_id,
    YEAR(l1.login_date) AS year,
    MONTH(l1.login_date) AS month_num,
    MONTHNAME(l1.login_date) AS month_name,
    COUNT(*) AS current_month_count,
    (
      SELECT COUNT(*) 
      FROM logins l2
      WHERE l2.user_id = l1.user_id
        AND YEAR(l2.login_date) = YEAR(DATE_SUB(MIN(l1.login_date), INTERVAL 1 MONTH))
        AND MONTH(l2.login_date) = MONTH(DATE_SUB(MIN(l1.login_date), INTERVAL 1 MONTH))
    ) AS previous_month_count
FROM logins l1
GROUP BY l1.user_id, year, month_num, month_name
ORDER BY l1.user_id, year, month_num;
