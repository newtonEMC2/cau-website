---
name: rest-api
description: REST endpoint conventions for this repo — resource naming, HTTP methods, status codes, offset pagination, camelCase JSON, /v1 versioning, ETags, OpenAPI. Use when designing, adding, or changing any HTTP API endpoint or its request/response shape.
---

# REST API conventions

Every HTTP endpoint in this repo follows the rules below. If a rule doesn't fit a case,
raise it instead of quietly breaking it.

## Rules

**1. Resources are plural nouns. Paths never contain verbs.**
- ✅ `/v1/workbooks`, `/v1/workbooks/{id}`, `/v1/workbooks/{id}/sheets`
- ❌ `/v1/getWorkbook`, `/v1/workbook/create`

**2. The HTTP method says what happens.**

| Method   | Use for                     | Example                       |
|----------|-----------------------------|-------------------------------|
| `GET`    | read one or a list          | `GET /v1/workbooks/{id}`      |
| `POST`   | create                      | `POST /v1/workbooks`          |
| `PUT`    | replace the whole resource  | `PUT /v1/workbooks/{id}`      |
| `PATCH`  | update some fields          | `PATCH /v1/workbooks/{id}`    |
| `DELETE` | remove                      | `DELETE /v1/workbooks/{id}`   |

**3. Safe and idempotent methods.**
- `GET` never changes anything.
- Repeating `GET`, `PUT` or `DELETE` has the same effect as calling it once.
  (`DELETE` on something already gone returns `404` or `204`, never an error that breaks retries.)
- `POST` endpoints that create things accept an `Idempotency-Key` header. A retry with the
  same key returns the original result and does not create a duplicate.

**4. Status codes.** Use only these:

| Code  | When                                                          |
|-------|---------------------------------------------------------------|
| `200` | success with a body                                           |
| `201` | created — include a `Location` header pointing at the new resource |
| `204` | success, no body (e.g. `DELETE`)                              |
| `400` | malformed request (bad JSON, wrong param type)                |
| `401` | not authenticated                                             |
| `403` | authenticated but not allowed                                 |
| `404` | resource doesn't exist                                        |
| `409` | conflicts with current state (e.g. duplicate name)            |
| `412` | `If-Match` ETag doesn't match (see rule 9)                    |
| `422` | well-formed but fails validation                              |
| `428` | update sent without the required `If-Match` header (see rule 9) |
| `429` | rate limited                                                  |
| `500` | unexpected server error                                       |

**5. Filtering, sorting and pagination go in query parameters. Pagination is offset-based.**
- Filter: `?status=active&ownerId=123`
- Sort: `?sort=createdAt` (ascending), `?sort=-createdAt` (descending), comma-separate for several fields.
- Paginate: `?limit=20&offset=40`. Every list endpoint has a documented default and maximum `limit`.
- List responses wrap items so metadata can be added without breaking clients:
  ```json
  { "items": [ ... ], "limit": 20, "offset": 40, "total": 135 }
  ```

**6. Nest at most one level.**
- ✅ `/v1/workbooks/{id}/sheets`
- ❌ `/v1/workbooks/{id}/sheets/{sheetId}/cells/{cellId}` → use `/v1/cells/{cellId}`
  (filter with `/v1/cells?sheetId=...` when needed).

**7. JSON formats.**
- Keys are `camelCase`: `workbookId`, `createdAt`.
- Dates and times are ISO 8601 strings in UTC: `"2026-11-05T14:30:00Z"`.
- IDs are stable and never reused. Expose them as strings.

**8. Versioning uses a URL prefix.**
- All routes live under `/v1/...`.
- Adding optional fields or new endpoints is fine within a version.
- Removing or renaming fields, changing types, or changing behavior is a breaking change and
  goes in a new version (`/v2`). Never break existing clients silently.

**9. ETags for caching and safe updates.**
- `GET` responses for a single resource include an `ETag` header.
- If the client sends a matching `If-None-Match`, return `304 Not Modified` with no body.
- `PUT`, `PATCH` and `DELETE` require `If-Match` with the current ETag:
  - missing → `428 Precondition Required`
  - doesn't match → `412 Precondition Failed`

  This stops one client from silently overwriting another client's changes.

**10. Actions that aren't plain CRUD become sub-resources.**
- ✅ `POST /v1/workbooks/{id}/exports`, `POST /v1/workbooks/{id}/duplicates`
- ❌ `POST /v1/workbooks/{id}/export`, `POST /v1/exportWorkbook`

**11. OpenAPI is the contract.**
- Every new or changed endpoint updates the OpenAPI spec in the same change.
- The spec documents parameters, request and response bodies, status codes, and the default and maximum `limit`.

## Checklist before finishing an endpoint

- [ ] Path is a plural noun under `/v1`, at most one level of nesting, no verbs
- [ ] Method matches the action; `GET` has no side effects
- [ ] Create `POST` supports `Idempotency-Key`
- [ ] Status codes come from the table in rule 4; `201` sets `Location`
- [ ] Lists use `limit`/`offset`/`sort` and return `{ items, limit, offset, total }`
- [ ] JSON is camelCase, dates ISO 8601 UTC, IDs strings
- [ ] Single-resource `GET` sends `ETag`; writes require `If-Match`
- [ ] No breaking change inside the current version
- [ ] OpenAPI spec updated
