---
"resource-registry": minor
---

`searchMetaData` accepts a second argument `{ strictType: true }` that ignores every candidate whose `@type` differs from the query's. Without it, behaviour and scores are unchanged.
