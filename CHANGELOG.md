# resource-registry

## 0.2.0

### Minor Changes

- 74b77da: `searchMetaData` accepts a second argument `{ strictType: true }` that ignores every candidate whose `@type` differs from the query's. Without it, behaviour and scores are unchanged.
- 95b73df: Warn with `console.warn` when a second copy of the package loads: each copy would keep its own registry, so the message points to the peerDependency rule.
- 59fa531: `createResource` now warns with `console.warn`, outside production, when it overwrites an existing IRI. Pass `{ replace: true }` as third argument to replace on purpose.

### Patch Changes

- efc7596: Security: the registry no longer has a prototype, so an IRI such as `__proto__` or `constructor` is stored and looked up as a plain key instead of reaching `Object.prototype`.

## 0.1.1

### Patch Changes

- 8a5bbda: Package metadata now points to Hermez: author, repository, bugs and homepage move to github.com/hermez-agency/resource-registry.
