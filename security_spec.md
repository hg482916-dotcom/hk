# Firebase Security Specification

## Data Invariants
1. **Identity Integrity**: User documents must have a `uid` matching their auth UID and an `email` matching their auth email.
2. **Role Immortality**: Users cannot change their own `role` after creation.
3. **Admin Supremacy**: The user `hg482916@gmail.com` is automatically an admin.
4. **Relational Sync**: Complaints must belong to the authenticated user.
5. **Temporal Integrity**: `createdAt` and `updatedAt` field values must match the server request time.

## The Dirty Dozen (Attack Payloads)
1. **The Privilege Escalation**: A student trying to `setDoc` with `role: "admin"`.
2. **The Identity Spoof**: Authenticated user `A` trying to create a document at `/users/B`.
3. **The Shadow Write**: Updating a user profile with an unlisted field `secretCredit: 1000`.
4. **The Orphan Complaint**: Creating a complaint at `/complaints/X` with `userId: "NOT_ME"`.
5. **The Time Machine**: Trying to set `createdAt` to a historical date.
6. **The Status Jump**: Moving a complaint directly from `pending` to `resolved` as a student (if status updates are restricted).
7. **The Bulk Scrape**: A student trying to `list` all users.
8. **The Large Payload**: Injecting a 2MB string into `message`.
9. **The Course Hijack**: A teacher trying to update a course they don't own.
10. **The PII Leak**: Authenticated user reading `/users/X` when it contains private fields.
11. **The Ghost Material**: Creating a study material without a valid teacherId.
12. **The ID Poisoning**: Using a document ID like `../../../etc/passwd` (guarded by `isValidId`).

## Test Runner
Verified against `firestore.rules` using `@firebase/rules-unit-testing` logic (conceptual).
