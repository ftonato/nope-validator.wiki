# Nope Boolean Documentation

- [true](#true)
- [false](#false)
{{primitives.toc.md}}

---

## true

Asserts if the entry is true

Signature:

`true(message: string)`

Example:

```js
Nope.boolean().true().validate(true); // returns undefined

Nope.boolean().true().validate(false); // returns the error message
```

## false

Asserts if the entry is false

Signature:

`false(message: string)`

Example:

```js
Nope.boolean().false().validate(false); // returns undefined

Nope.boolean().false().validate(true); // returns the error message
```

{{primitives.docs.md}}
