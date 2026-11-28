/*
Day 1: Union + narrowing

Problem:     logPerson had to handle both User (occupation) and Admin (role)
My mistake:  Used Admin & User (intersection) and only thought about types
Fix:         Param type Person (union), then 'role' in person to narrow
Rule:        Union = only shared props allowed. Need more? Narrow first.
*/

