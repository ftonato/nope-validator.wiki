# Nope Array Documentation

- [required](#required)
- [of](#of)
- [ofAsync](#ofAsync)
- [minLength](#minLength)
- [maxLength](#maxLength)
- [mustContain](#mustContain)
- [hasOnly](#hasOnly)
- [every](#every)
- [some](#some)
- [length](#length)
{{primitives.toc.md}}

---

## required

Required field (not nil)

Signature:

`required<T>(message: string)`

Example:

```js
const validator = Nope.array().required("requiredError");

validator.validate(null); // returns requiredError
validator.validate([42]); // returns undefined
```

## of

Require the values to be of a certain type

Signature:

`of(type: Validatable<T>)`

Example:

```js
const schema = Nope.object().shape({
  names: Nope.array().of(Nope.string().min(5)).required(),
});

schema.validate({
  names: ["Geralt"],
}); // returns undefined;
```

## ofAsync

If you are using async schema validation, please use `ofAsync` instead of the normal `of`

## minLength

Validate if array is greater than a certain length

Signature:

`minLength(length: number, message?: string)`

Example:

```js
const validator = Nope.array().minLength(5, "minLengthErrorMessage");

validator.validate(undefined); // returns undefined
validator.validate([1, 2, 3, 4, 5, 6]); // returns undefined
validator.validate([1, 2, 3, 4]); // returns 'minLengthErrorMessage'
```

## maxLength

Max length of the field

Signature:

`maxLength(length: number, message?: string)`

Example:

```js
const validator = Nope.array().maxLength(5, "maxLengthErrorMessage");

validator.validate(undefined); // returns undefined
validator.validate([1, 2, 3, 4]); // returns undefined
validator.validate([1, 2, 3, 4, 5, 6]); // returns 'minLengthErrorMessage'
```

## mustContain

Must contain a certain item

Signature:

`mustContain(value: T, message?: string)`

Example:

```js
const validator = Nope.array().mustContain(2, "containError");

validator.validate([1, 3, 4]); // returns 'containError'
validator.validate([1, 2, 3, 4]); // returns undefined
```

## hasOnly

Must only contain certain items

Signature:

`hasOnly(values: T[], message?: string)`

Example:

```js
const validator = Nope.array().hasOnly([1, 2, 3], "invalidEntries");

validator.validate([1, 2, 3]); // returns undefined
validator.validate([1, 2, 3, 4]); // returns 'invalidEntries'
validator.validate([4, 5, 6]); // returns 'invalidEntries'
```

```js
const validator = Nope.array()
  .of(Nope.array().of(Nope.string()))
  .hasOnly([["a"]], "invalidEntries");

validator.validate([["a"]]); // returns undefined
validator.validate([["b"]]); // returns 'invalidEntries'
```

## every

Every item passes predicate. Alike `Array.prototype.every`

Signature:

`every(predicate: item => boolean, message?: string)`

Example:

```js
const isEven = (value) => value % 2 === 0;

const validator = Nope.array().every(isEven, "everyError");

validator.validate(undefined); // returns undefined
validator.validate([]); // returns undefined
validator.validate([2, 4, 6]); // returns undefined
validator.validate([1, 2, 4]); // returns 'everyError'
validator.validate([1, 3, 5]); // returns 'everyError'
```

## some

Some items pass the predicate. Alike `Array.prorotype.some`

Signature:

`some(predicate: item => boolean, message?: string)`

Example:

```js
const isEven = (value: number) => value % 2 === 0;

const validator = Nope.array<any>().some(isEven, 'whereSomeError');

validator.validate(undefined) // returns undefined
validator.validate([]) // returns undefined
validator.validate([1,2,3]) // returns undefined
validator.validate([2,4,6]) // returns undefined
validator.validate([1,3,5]) // returns 'whereSomeError'
```

## length

Asserts if the array has exactly the given number of items.

Signature:

`length(size: number, message?: string)`

Example:

```js
Nope.array().length(3).validate(["a", "b", "c"]); // returns undefined
Nope.array().length(3).validate(["a"]); // returns the error message
```

{{primitives.docs.md}}
