# Third-Party Notices and Attributions

**Management Digital** incorporates open-source software components from third parties. Each component remains subject to its respective license terms. This document provides attribution for key dependencies declared in `package.json`.

## Runtime & Framework Dependencies

| Package | Version Spec | License (per package metadata) | Notes |
|---|---|---|---|
| `next` | `^15.5.20` | MIT | React fullstack framework |
| `react` / `react-dom` | `^19.0.0` | MIT | UI library |
| `drizzle-orm` | `^0.45.2` | Apache-2.0 | TypeScript ORM |
| `pg` | `^8.20.0` | MIT | PostgreSQL client |
| `@aws-sdk/client-s3` | `^3.1057.0` | Apache-2.0 | S3-compatible object storage SDK |
| `@tanstack/react-query` | `^5.90.21` | MIT | Server state & caching |
| `@tanstack/react-query-devtools` | `^5.91.3` | MIT | Devtools for TanStack Query |
| `@vercel/analytics` | `^2.0.1` | MPL-2.0 | Analytics integration |
| `@vercel/speed-insights` | `^2.0.0` | MPL-2.0 | Speed insights integration |
| `animejs` | `^4.3.6` | MIT | Animation engine |
| `axios` | `^1.15.0` | MIT | HTTP client |
| `axios-cookiejar-support` | `^6.0.5` | MIT | Cookie jar support for Axios |
| `bcryptjs` | `^2.4.3` | MIT | Password hashing |
| `dotenv` | `^16.4.7` | BSD-2-Clause | Environment variable loader |
| `jsonwebtoken` | `^9.0.2` | MIT | JWT signing & verification |
| `jspdf` | `^4.2.1` | MIT | PDF generation |
| `jspdf-autotable` | `^5.0.8` | MIT | PDF table plugin |
| `lucide-react` | `^0.469.0` | ISC | Icon library |
| `qrcode` | `^1.5.4` | MIT | QR code generator |
| `react-hot-toast` | `^2.6.0` | MIT | Toast notifications |
| `recharts` | `^2.15.0` | MIT | Charting library |
| `sweetalert2` | `^11.15.3` | MIT | Modal & alert dialogs |
| `tough-cookie` | `^6.0.1` | BSD-3-Clause | Cookie parsing & jar |
| `uuid` | `^14.0.0` | MIT | UUID generation |
| `xlsx` | `0.20.3` (CDN tarball) | Apache-2.0 | SheetJS Community Edition (`https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz`) |
| `zod` | `^4.3.6` | MIT | Schema validation |

## Development & Build Dependencies

- `tailwindcss` / `@tailwindcss/postcss` (`^4.0.0`) — MIT
- `typescript` (`^5.7.2`) — Apache-2.0
- `eslint` (`^9.17.0`) & `eslint-config-next` (`15.1.7`) — MIT
- `drizzle-kit` (`^0.30.1`) — Apache-2.0
- `tsx` (`^4.19.2`) — MIT
- `@faker-js/faker` (`^9.3.0`) — MIT
- `agentation` (`^3.0.2`) — See package license metadata

## Notice

For exact license texts of each installed package, refer to the `LICENSE` files inside `node_modules/<package>` after installation (`npm ci --allow-remote=root`).
