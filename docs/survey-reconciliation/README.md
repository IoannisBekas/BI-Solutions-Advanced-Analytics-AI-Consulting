# How six yes answers in a ten-row export become 75%

An analyst receives ten survey rows. Six have a yes in the answer column. The dashboard shows 75%. Before changing the report to 60%, check what a row represents and which rows should count.

Run [the SQLite query](reconcile.sql) in an empty database. It includes ten synthetic rows and a two-row lookup table. It only reads data from the query itself. These are practice numbers, independent of any client dataset.

## Follow one correction

Submission B initially said no at 09:02. The respondent changed it to yes at 09:12. For this exercise, a later reply replaces the earlier one. Partition by submission ID and order by time, using the import sequence to decide ties. Keep the first row in descending order. That leaves nine submissions and a count of one excluded row.

In a real export, first confirm how corrections are represented. If two rows can mean two independent visits, collapsing them would change the question.

## Keep the unmapped category visible

Submission F has category Z, which is absent from the lookup. A left join keeps that yes answer and reports its category as unclassified. An inner join would lose it. The total would fall to five yes answers out of seven, or 71.4%. Check that category keys are unique too. Repeating a lookup row can inflate the count.

## Reconstruct the denominator

Submission I skipped this optional question. A blank is distinct from a no. The result is six yes answers, two no answers and one blank. Count only the eight valid answers in the denominator. The query returns a null rate if nobody answered.

| Checkpoint | Expected value |
| --- | ---: |
| Export rows | 10 |
| Unique IDs | 9 |
| Superseded submissions | 1 |
| Rows after the category join | 9 |
| Unclassified rows | 1 |
| Valid answers | 8 |
| Yes answers | 6 |
| Yes rate | 75% |

Change F to a no and rerun. The rate should become 62.5% and the unclassified count should stay at one. Use the [survey reconciliation worksheet](https://www.bisolutions.group/case-studies/survey-data-reporting#worksheet) to record the counts from your own pipeline.
