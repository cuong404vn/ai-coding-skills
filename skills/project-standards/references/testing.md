# Testing

Protect behavior at the cheapest layer that can catch the bug.

## Test Layers

| Layer | Protects | Speed | Amount |
|---|---|---|---|
| Unit | Domain rules, calculations, parsing, edge cases | ms | Most |
| Contract | Public API/module/adapter shapes stay compatible | fast | Per boundary |
| Integration | Real DB, file system, queue, HTTP client against a fake server | seconds | Key paths |
| End-to-end / smoke | Critical user journeys (login, checkout, export) | slow | Few |

## Rules

- **Bug fix: write a failing test that reproduces the bug, then fix it.** The test stays forever.
- Test behavior through public surfaces, not private internals — refactors should not break tests.
- One reason to fail per test; name it as a sentence: `rejects_order_when_stock_is_zero`.
- Arrange / Act / Assert structure; keep setup small with builders or factories.
- Deterministic: control time, randomness, timezone, locale; no sleeps — wait on conditions.
- Independent: tests run in any order and in parallel; each cleans up after itself.
- Never use real user data, production databases or paid production APIs. Use temp directories, test databases/containers, in-memory fakes, recorded responses.
- Mock only what you do not own or what is slow/non-deterministic (network, clock, vendor SDK). Prefer fakes over deep mock chains.
- Cover the edges: empty, one, many, max size, invalid input, unauthorized user, timeout, duplicate request.
- Do not chase 100 % coverage; cover rules that matter and code that has broken before. A coverage threshold in CI is fine to stop it dropping.
- Never delete, skip or weaken a test to make a change pass. If a test is wrong, fix it and explain why in the report.
- **Name the break:** before writing a test, say which wrong change in the production code would make it fail. If no realistic change would, the test protects nothing.
- **Watch it fail first** when practical: a new test that has never failed may not be testing anything.
- Expected values are written by hand from the requirement, not computed by the same logic under test.
- Assert on real outcomes, not on the mock itself (a test that only checks "the mock was called" usually proves nothing).
- Avoid tests that fail only when wording, styling or a constant changes on purpose.
- Before reporting done, run the **full** test suite, not only the new tests, and report any failure — even ones you did not cause.

## Test Data

- Factories/builders produce valid objects by default; tests override only what they care about.
- Fixtures are small, readable and live next to the tests that use them.
- Seed scripts for local dev are separate from test fixtures and contain no real personal data.

## Where Tests Live

Follow the ecosystem convention:

- JS/TS: `*.test.ts` next to the file or in `tests/`; Vitest/Jest; Playwright for e2e.
- Python: `tests/` mirroring `src/`; pytest.
- Go: `*_test.go` next to the code; `go test ./...`.
- Rust: unit tests in `mod tests`, integration tests in `tests/`.
- Java/Kotlin: `src/test/...`; JUnit 5.
- C#: separate `*.Tests` project; xUnit/NUnit.
- PHP: `tests/`; PHPUnit/Pest.
- Dart/Flutter: `test/`; `flutter test`.
