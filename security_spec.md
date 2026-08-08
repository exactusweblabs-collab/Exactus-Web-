# Security Specification - Exactus Web Labs

## Data Invariants
- An inquiry must contain a valid name, email, and message.
- The `status` must be 'new' upon creation.
- `createdAt` must match the server timestamp.
- Inquiries can be created by anyone (unauthenticated for the demo, or we can restrict it if needed, but usually contact forms are public).
- Inquiries can ONLY be read or updated by admins.

## The Dirty Dozen Payloads

1. **Identity Spoofing**: Attempt to create an inquiry with an `admin` flag (if one existed) or spoofing a status of 'contacted'.
2. **Resource Poisoning**: Sending a 10MB message string.
3. **ID Poisoning**: Using a document ID that is a very long junk string.
4. **State Shortcutting**: Updating an inquiry's `status` directly to 'archived' without being an admin.
5. **PII Leak**: An unauthenticated user attempting to list all inquiries.
6. **Immutable Field Violation**: Attempting to change the `createdAt` timestamp of an existing inquiry.
7. **Type Mismatch**: Sending `budget` as a number instead of a string.
8. **Enum Violation**: Sending `industry` as 'Gambling' (not in the enum).
9. **Size Violation**: Sending a `name` longer than 100 characters.
10. **Unauthorized Read**: An authenticated user (non-admin) trying to read another person's inquiry.
11. **Malicious Delete**: An unauthenticated user attempting to delete an inquiry document.
12. **Batch Desync**: Attempting to create an inquiry while also trying to create an admin record in the same batch.

## Test Scenarios
- Public `create` on `/inquiries` is allowed if schema is valid.
- `read`, `update`, `delete` on `/inquiries` is DENIED for everyone except admins.
- Admin check is performed via a lookup in the `/admins` collection.
