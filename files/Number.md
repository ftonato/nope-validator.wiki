# Nope Number Documentation

- [integer](#integer)
- [min](#min)
- [greaterThan](#greaterThan)
- [max](#max)
- [lessThan](#lessThan)
- [positive](#positive)
- [negative](#negative)
- [between](#between)
{{primitives.toc.md}}


---

## integer

Asserts if the entry is an integer

Signature:

`integer(message: string)`

Example:

```js
Nope.number().integer("error message").validate(2); // returns undefined

Nope.number().integer("error message").validate(4.2); // returns the error message
```

## min

alias for [greaterThan](#greaterThan)

Signature:

`min(size: number, message: string)`

## greaterThan

Asserts if the entry is smaller than a threshold

Signature:

`greaterThan(size: number, message: string)`

Example:

```js
Nope.number().greaterThan(1, "error message").validate(2); // returns undefined

Nope.number().greaterThan(1, "error message").validate(1); // returns the error message
```

## max

alias for [lessThan](#lessThan)

Signature:

`max(size: number, message: string)`

## lessThan

Asserts if the entry is greater than a threshold

Signature:

`lessThan(size: number, message: string)`

Example:

```js
Nope.number().lessThan(1, "error message").validate(-1); // returns undefined

Nope.number().lessThan(1, "error message").validate(2); // returns the error message
```

## positive

Asserts if the entry is positive

Signature:

`positive(message: string)`

Example:

```js
Nope.number()
  .positive('error message')
  .validate(42); // returns undefined

Nope.number()
  .positive('error message')
  .validate(-42); // returns the error message
```

## negative

Asserts if the entry is negative

Signature:

`negative(message: string)`

Example:

```js
Nope.number()
  .negative('error message')
  .validate(-42); // returns undefined

Nope.number()
  .negative('error message')
  .validate(42); // returns the error message
```

## between

Asserts if the entry's length is between a range

Signature:

`public between(sizeStart: number, sizeEnd: number, atLeastMessage: String, atMostMessage: String)`

Example:

```js
Nope.string().between(3, 5).validate(4) // returns undefined;
Nope.string().between(3, 5).validate(1) // returns the error message;
Nope.string().between(3, 5).validate(42) // returns the error message;
```

{{primitives.docs.md}}
