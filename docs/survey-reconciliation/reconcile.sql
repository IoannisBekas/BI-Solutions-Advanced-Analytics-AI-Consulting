-- SQLite. Synthetic inputs only. No application tables or client data needed.
WITH
exported (seq, submission, submitted_at, category, answer) AS (
  VALUES (1, 'A', '09:01', 'X', 'yes'),
         (2, 'B', '09:02', 'X', 'no'),
         (3, 'C', '09:03', 'X', 'yes'),
         (4, 'D', '09:04', 'Y', 'yes'),
         (5, 'E', '09:05', 'Y', 'yes'),
         (6, 'F', '09:06', 'Z', 'yes'),
         (7, 'G', '09:07', 'X', 'no'),
         (8, 'H', '09:08', 'Y', 'no'),
         (9, 'I', '09:09', 'Y', NULL),
         (10,'B', '09:12', 'X', 'yes')
),
categories (code, description) AS (VALUES ('X', 'Online'), ('Y', 'In person')),
ranked AS (
  SELECT *, ROW_NUMBER() OVER (
    PARTITION BY submission ORDER BY submitted_at DESC, seq DESC
  ) AS recency
  FROM exported
),
responses AS (
  SELECT r.submission, r.answer, COALESCE(c.description, 'Unclassified') AS channel
  FROM ranked AS r
  LEFT JOIN categories AS c ON c.code = r.category
  WHERE r.recency = 1
),
totals AS (
  SELECT COUNT(*) AS joined_rows,
         COUNT(CASE WHEN channel = 'Unclassified' THEN 1 END) AS unclassified,
         COUNT(CASE WHEN answer IN ('yes', 'no') THEN 1 END) AS valid_answers,
         COUNT(CASE WHEN answer = 'yes' THEN 1 END) AS yes_answers
  FROM responses
)
SELECT (SELECT COUNT(*) FROM exported) AS raw_rows,
       (SELECT COUNT(DISTINCT submission) FROM exported) AS distinct_ids,
       (SELECT COUNT(*) FROM ranked WHERE recency > 1) AS superseded,
       totals.*,
       100.0 * yes_answers / NULLIF(valid_answers, 0) AS yes_percent
FROM totals;
