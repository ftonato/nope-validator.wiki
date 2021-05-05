# Nope Date Documentation

- [before](#before)
- [after](#after)
{{primitives.toc.md}}

---

## before

Asserts if the entry is before a certain date

Signature:

`before(date: string | number | Date, message: string)`

Example:

```js
Nope.date().before("2019-01-01").validate("2018-31-12"); // returns undefined

Nope.date().before("2019-01-01").validate("2019-01-02"); // returns the error message
```

## after

Asserts if the entry is after a certain date

Signature:

`after(date: string | number | Date, message: string)`

Example:

```js
Nope.date().after("2019-01-01").validate("2018-02-01"); // returns undefined

Nope.date().after("2019-01-01").validate("2018-31-12"); // returns the error message
```

{{primitives.docs.md}}
