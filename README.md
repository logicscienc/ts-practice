# TypeScript Practice

Daily TypeScript exercises. Each file has the solution plus a short note on what I got wrong and what I learned.

## Progress

| Day | Topic | File |
|-----|-------|------|
| 01 | Union types + narrowing with `in` | [day-01-union-narrowing.ts](./day-01-union-narrowing.ts) |

## My Rules (cheat sheet)

1. `A | B` means either A or B. `A & B` means both combined.
2. On a union, only properties shared by every member are allowed.
3. Need a property that isn't shared? **Narrow first**:
   - `typeof x === 'string'` for primitives
   - `x instanceof Foo` for classes
   - `'prop' in x` for objects with different properties
   - `x.kind === 'a'` for discriminated unions
4. When I see "property doesn't exist on type", ask: *what do I know about this value at this line?*

## Mistakes I keep an eye on

- Reaching for a type change when the real fix is narrowing in code.