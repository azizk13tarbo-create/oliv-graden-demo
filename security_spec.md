# Olive Garden Restaurant — Firestore Security Specification (Phase 0)

## 1. Data Invariants
1. **Default Deny**: Any path not explicitly matched is denied for both read and write.
2. **PII Isolation**: `reservations` (customer phone & name) and `contactMessages` (customer phone, email, message) are strictly unreadable (`get` and `list`) by anyone other than a verified Admin.
3. **Public Reservation Submission Integrity**: Public visitors may only `create` documents in `reservations` with `status == 'pending'`, valid server timestamp `createdAt == request.time`, bounded string lengths, guest count between 1 and 50, and zero extra/shadow fields. They cannot confirm their own booking or modify/delete any reservation.
4. **Public Website Feedback Integrity**: Public visitors may `create` website feedback with rating `1..5`, bounded text, `createdAt == request.time`, and zero shadow fields. Public `list` queries are strictly constrained to `resource.data.approved == true`.
5. **Verified Admin Only Mutations**: Only a verified Admin (`request.auth.token.email_verified == true` and bootstrapped admin email `azizk13tarbo@gmail.com` or UID present in `/admins/{uid}`) may mutate `settings`, `menuCategories`, `menuItems`, `gallery`, `offers`, update/delete `reservations`, moderate `feedback`, manage `contactMessages`, or manage `admins`.
6. **Immutability**: `createdAt` on `reservations`, `feedback`, and `contactMessages` is immutable on update. Customer details on `reservations` cannot be tampered with during status updates.
7. **ID & Size Poisoning Guards**: Every single-document operation validates `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, `<= 128` chars), and every string/list field enforces strict `.size()` caps.

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Self-Confirmed Reservation**: Public `create` on `/reservations/res1` with `status: "confirmed"` instead of `"pending"`.
2. **Shadow Field Injection on Reservation**: Public `create` on `/reservations/res2` with an undeclared field `isVip: true`.
3. **Forged Timestamp on Reservation**: Public `create` on `/reservations/res3` with a client-backdated `createdAt` (`!= request.time`).
4. **PII Scraping on Reservations**: Unauthenticated or non-admin signed-in user attempting `list` or `get` on `/reservations`.
5. **PII Scraping on Contact Messages**: Unauthenticated or non-admin signed-in user attempting `list` or `get` on `/contactMessages`.
6. **Email Spoofing Attack**: Signed-in user with `email: "azizk13tarbo@gmail.com"` but `email_verified: false` attempting to update `/settings/public`.
7. **Self-Assigned Admin Escalation**: Non-admin authenticated user attempting `create` on `/admins/{uid}` with `role: "admin"`.
8. **Unverified Menu Tampering**: Non-admin user attempting to update `/menuItems/st-1` to change `priceLabel` to `"₹ 0"`.
9. **Rating Range Poisoning on Feedback**: Public `create` on `/feedback/fb1` with `rating: 999` or `rating: "five"`.
10. **Denial-of-Wallet Oversized String**: Public `create` on `/contactMessages/cm1` with a 5,000-character `message` exceeding `800`.
11. **Document ID Poisoning**: Public `create` on `/reservations/bad$id..script` failing `isValidId()`.
12. **Unfiltered Feedback Scraping**: Unauthenticated user attempting `list` on `/feedback` without filtering `approved == true` (attempting to read hidden/moderated feedback where `approved == false`).
