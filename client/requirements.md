## Packages
framer-motion | Page transitions and scroll-triggered animations
lucide-react | Icons for the UI

## Notes
- JWT authentication used for admin dashboard. Token stored in localStorage as `adminToken`.
- Protected requests MUST include `Authorization: Bearer <token>` in headers.
- Appointment form uses native date/time inputs for best mobile compatibility, bound to standard text fields in schema.
- Uses `api` and `buildUrl` from `@shared/routes` to ensure contract consistency.
