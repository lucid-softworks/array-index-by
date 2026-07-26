# `@lucid-softworks/array-index-by`

Index array values by a derived key in a type-safe `Map`.

```ts
import { indexBy } from "@lucid-softworks/array-index-by";

const users = indexBy(
  [
    { id: "ada", active: true },
    { id: "lin", active: false },
  ],
  (user) => user.id,
);
```

Later values replace earlier values with the same key. Replacing a value does
not move the key's original insertion position. `Map` allows object, symbol,
and prototype-like string keys without coercion.
