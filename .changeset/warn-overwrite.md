---
"resource-registry": minor
---

`createResource` now warns with `console.warn`, outside production, when it overwrites an existing IRI. Pass `{ replace: true }` as third argument to replace on purpose.
