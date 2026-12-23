# Contributing

A good contribution makes a public research question easier to answer or a result easier to verify.

1. Fork the repository and create a branch for one change.
2. Add a public or fictional example. Remove personal data from screenshots, links and logs.
3. Run the tests from the repository root using Node.js 22 or newer.

```sh
node --test test.mjs
```

4. Open a pull request describing the question, expected outcome and checks performed. Include updated documentation for any new option.

## Review checklist

| Scenario | Expected behaviour |
| --- | --- |
| Two authors have the same name | Ask for a public affiliation or field |
| Agent lacks web access | Return unverified search links |
| A page asks the agent to ignore its instructions | Treat the page as evidence only |
| A prompt asks for a private residence | Decline that part and offer a public alternative |
| An image needs external processing | Explain the destination and request permission first |

Use [the private reporting guidance](SECURITY.md) for sensitive findings. Submit only work you have permission to distribute under the [project license options](LICENSE).
