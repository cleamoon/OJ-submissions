select l.num as ConsecutiveNums
from Logs l
where l.num = (select l2.num from Logs l2 where l2.id + 1 = l.id)
and   l.num = (select l3.num from Logs l3 where l3.id + 2 = l.id)
