# SHA-256 Manifest — Safe File & Repository Processing Pipeline (final local)

Generated 2026-12-04 (read-only verification; no commit/push/publication
was made for this manifest).

```
dc6285def257779b0cfae9e759398a81579a05c2427cb0d9c46c108b7ca5197d  01-SAFE-FILE-PROCESSING-SPEC.md
abfc246f17ca45b1665931b4e9b0457c208c04e113020f367eabc0bbe3eb3835  02-SAFE-REPOSITORY-HANDLING-SPEC.md
335b784ccb2e64c79da1f6f3d665c3148dedbdf93757d5ddbdca9ff0e0f71727  03-SECURITY-PREFLIGHT-CHECKLIST.md
7fb123fa077ce0596c7cc5299eeee4a1ba500b01f3b6a4f8610edd02db3a31ab  04-RECOVERY-AND-STOP-PROCEDURE.md
0053a6eb8df015c3fa2a6487996c5fda563fb130aee31e32ac78d70577f197ee  05-INTEGRATION-PLAN.md
99f5844a61b0d3e0976dfe37ed80277b46602ca7d137340496b2213a0df33ce1  06-REVISION-CHANGELOG-AND-CLAIMS.md
```

Manifest revision note (2026-12-04): doc 06's hash changed from
`457f6170…` to `99f5844a…` by a narrowly scoped correction (its header
paragraph only) that records the verified local/public state below.
The correction is LOCAL ONLY — not committed, pushed, or published —
so the public copy of doc 06 still carries the earlier wording until
the user approves publication.

## Local vs public comparison (2026-12-04, this check)
- Docs 01, 02, 03, 04, 06: public raw copies are byte-identical to
  local (SHA-256 match).
- Doc 05: the public **git repository** contains the revised text
  (uploads commit `1db337e`; the local clone's file hashes to
  `0053a6eb…`, matching local), but the raw download endpoint returned
  the PRE-revision bytes (`3a620644…`) at this check — a stale CDN copy.
  An earlier check in the same evening returned matching MD5 for all
  six, so the raw endpoint is inconsistent across requests; the git
  content of record is the revised version.
- Doc 06's original statement that "the revision exists only locally"
  was outdated in one respect: the revision WAS uploaded to the public
  repo at the user's link request (commit `1db337e`). That statement
  has since been corrected in the local doc 06 (see the revision note
  above); the correction itself is unpublished pending user approval.
