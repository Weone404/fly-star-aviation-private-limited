# FlyStar Full Test Validation Report

Date: 2026-12-18
Branch: `geo/keyword-mapping`

## Result

**PASS** — the complete existing Vitest suite passed using the sequential
forks-pool command:

```text
npx vitest run --pool=forks --maxWorkers=1 --fileParallelism=false
```

- Exit code: `0`
- Test files: 44 passed, 0 failed
- Tests: 318 passed, 0 failed, 0 skipped
- Duration: 63.15 seconds
- Remaining subprocess errors, timeouts, or worker crashes: none observed

## Windows Node.js subprocess issue

The earlier `threads`-pool runs on Windows with Node.js `v26.15.0` caused 18
tests that synchronously spawn Node child processes to fail. The captured
children aborted during Node initialization with status `134` and:

```text
Assertion failed: ncrypto::CSPRNG(nullptr, 0)
```

The failure occurred before the child scripts ran; it was not an application
assertion failure. The affected tests are in
`src/test/fetchBlogsConfig.test.ts` (16 cases) and
`src/test/previewBlogFetchFailure.test.ts` (2 cases).

The forks pool runs test files in separate Node processes instead of worker
threads. That execution context avoids the observed Node initialization
assertion when tests spawn child Node processes. This is supported by the
targeted forks-pool reruns passing all 27 tests across the two affected files,
and by this complete forks-pool run passing all 318 tests.

The earlier full threads-pool run reported 18 subprocess failures and an
admin-auth `beforeAll` timeout; `adminAuth.test.ts` passed independently with
24/24 tests. No timeout or worker crash occurred in the full forks-pool run.

## Comparison with previous validation

| Validation | Previously established result |
|---|---|
| TypeScript | Passed |
| ESLint | Passed; 9 existing warnings |
| Production build | Passed |
| Smoke checks | 147/147 passed |
| Focused GEO/navigation tests | 42/42 passed |
| Full suite, threads pool | 18 subprocess failures; an earlier full run also had an admin-auth setup timeout |
| Affected subprocess tests, forks pool | 27/27 passed |
| Full suite, forks pool | **318/318 passed; 44/44 files passed** |

## Repository safety

The branch remained `geo/keyword-mapping`. Before and after the test run, the
same pre-existing modified files were present:

- `public/feed.xml`
- `public/sitemap.xml`
- `src/data/geo/locationRecords.ts`
- `src/lib/blogData.remote.js`
- `src/lib/routeMeta.ts`
- `src/lib/seoKeywords.ts`
- `src/pages/Courses/Atpl.tsx`
- `src/pages/Courses/Cpl.tsx`
- `src/pages/dgca/ground-classes.tsx`
- `src/test/geoArchitecture.test.ts`

The existing untracked GEO reports were preserved. No source, test,
configuration, dependency, generated, or environment file was changed by this
validation. This report is the only file created for the current task.

`git diff --check` exited `0` before and after the test run. Git emitted
line-ending warnings for the existing modified `public/feed.xml`,
`public/sitemap.xml`, and `src/lib/blogData.remote.js`; it reported no
whitespace errors.

No existing work was overwritten. No files were staged, and no commits,
pushes, merges, or deployments were performed.
