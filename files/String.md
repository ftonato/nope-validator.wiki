# Nope String Documentation

- [regex](#regex)
- [url](#url)
- [email](#email)
- [min](#min)
- [greaterThan](#greaterThan)
- [max](#max)
- [lessThan](#lessThan)
- [exactLength](#exactLength)
- [length](#length)
- [uuid](#uuid)
- [between](#between)
{{primitives.toc.md}}

---

## regex

Asserts if the entry matches the pattern

Signature:

`regex(regex: RegExp, message: string)`

Example:

```js
Nope.string().regex(/abc/i).validate("abc"); // returns undefined

Nope.string().regex(/abc/i).validate("123"); // returns the error message
```

## url

Asserts if the entry is a valid URL


Signature:

`url(message: string)`

Example:

```js
Nope.string().url().validate("http://google.com"); // returns undefined

Nope.string().url().validate("http:google.com"); // returns the error message
```

## email

Asserts if the entry is a valid email

Signature:

`email(message: string)`

Example:

```js
Nope.string().email().validate("test@gmail.com"); // returns undefined

Nope.string().email().validate("testgmail.com"); // returns the error message
```

## min

alias for [greaterThan](#greaterThan)

Signature:

`min(length: number, message: string)`

## greaterThan

Asserts if the entry is smaller than a threshold

Signature:

`greaterThan(length: number, message: string)`

Example:

```js
Nope.string().greaterThan(4).validate("https"); // returns undefined

Nope.string().greaterThan(4).validate("http"); // returns the error message
```

## max

alias for [lessThan](#lessThan)

Signature:

`max(length: number, message: string)`

## lessThan

Asserts if the entry is greater than a threshold

Signature:

`lessThan(length: number, message: string)`

Example:

```js
Nope.string().lessThan(4).validate("url"); // returns undefined

Nope.string().lessThan(4).validate("http"); // returns the error message
```

## exactLength

Asserts if the entry is of exact length

Signature:

`exactLength(length: number, message: string)`

Example:

```js
Nope.string().exactLength(4).validate("test"); // returns undefined

Nope.string().exactLength(4).validate("testing"); // returns the error message
```

## length

Alias for [exactLength](#exactLength). Validates that the string has exactly the given number of characters.

Signature:

`length(size: number, message?: string)`

Example:

```js
Nope.string().length(5).validate("hello"); // returns undefined
Nope.string().length(5).validate("hi"); // returns the error message
```

## uuid

Asserts if the entry is a valid UUID string (v1, v4, v5, and other standard formats).

Signature:

`uuid(message?: string)`

Example:

```js
Nope.string().uuid().validate("550e8400-e29b-41d4-a716-446655440000"); // returns undefined
Nope.string().uuid("bad id").validate("not-a-uuid"); // returns "bad id"
```

## between

Asserts if the entry's length is between a range

Signature:

`public between(startLength: number, endLength: number, atLeastMessage: String, atMostMessage: String)`

Example:

```js
Nope.string().between(3, 5).validate('test') // returns undefined;
Nope.string().between(3, 5).validate('42') // returns the error message;
Nope.string().between(3, 5).validate('magical') // returns the error message;
```

{{primitives.docs.md}}
