# DEPLOYMENT.md: deployment, security and performance (CLO 3)

You will explain this file in the defense. Write the reasons yourself.

## 1. Live URLs

- **API base URL:** https://filipino-club-api.onrender.com
- **Health check:** https://filipino-club-api.onrender.com/up
- **CORS:** Configure `CORS_ALLOWED_ORIGINS` in Render with the Netlify site origin. The repository's fallback allows `*`, so verify the Render value before submission.
- **Frontend:** A Netlify site is published. Its URL and whether it contains the latest frontend commit have not been verified here.

## 2. Architecture

_Diagram of the deployed system (`docs/deployment.png`): browser, frontend host, API host, database, and any queue, cache or storage service._

| Part | Hosted on | Why this choice |
| --- | --- | --- |
| Frontend (Vue) | Netlify | It hosts the Vue frontend and supports building and publishing the application from GitHub. The latest frontend commit has not been verified as deployed. |
| Laravel API | Render | It hosts the Laravel backend and provides a public URL so the frontend can communicate with the API. |
| Database | Render PostgreSQL | It provides a production relational database for users, member profiles, monthly dues, payments, donations, and announcements. |

## 3. Environment variables

_Names only, never values._

| Variable | Purpose |
| --- | --- |
| `APP_KEY` | Encryption key |
| `DB_*` | Database connection |
| `CORS_ALLOWED_ORIGINS` | Frontend URL allowed to call the API |
| `APP_ENV`, `APP_DEBUG` | Laravel environment and debug behavior; verify the production values in Render. |
| `SANCTUM_EXPIRATION` | Optional token lifetime in minutes; defaults to 1440 minutes (24 hours) in `config/sanctum.php`. |

## 4. Security controls

| Control | How it is applied | Why it matters for this app |
| --- | --- | --- |
| `APP_DEBUG=false`, `APP_ENV=production` | These are the required Render production settings. Confirm their actual values in the Render service dashboard; they cannot be verified from the repository. | Prevents detailed debugging information from being exposed to users. |
| HTTPS only | The deployed API uses its Render HTTPS URL, and Netlify serves the frontend over HTTPS. | Protects information transferred between the browser and API. |
| CORS limited to the frontend | `config/cors.php` reads `CORS_ALLOWED_ORIGINS`; set it in Render to the Netlify origin. The code fallback is `*`, so verify the deployed value. | Restricts which browser origins can read API responses. |
| Rate limiting | `routes/api.php` applies `throttle:6,1` to registration and login (six attempts per minute per IP). Other API routes do not have an explicit throttle in this route file. | Slows repeated attempts against account creation and login. |
| Token expiry and logout revocation | `config/sanctum.php` sets a default token expiration of 1440 minutes (24 hours), configurable with `SANCTUM_EXPIRATION`. `AuthController::logout` also revokes the token used for that request. Verify that Render has not overridden the default. | Limits how long a bearer token can be used and invalidates it when the user logs out. |
| No sensitive fields in responses | API resources such as `UserResource` explicitly choose response fields and omit password and authentication secrets. | Protects private account information. |

## 5. Performance optimizations

| Optimization | Where | Why |
| --- | --- | --- |
| Eager loading (no N+1) | API controller queries use Eloquent `with(...)` and `withSum(...)` for related members, payments, dues, authors, and donations. | Reduces unnecessary database queries when retrieving related records. |
| Database indexes | Database migrations define indexes for commonly queried fields, foreign keys, and unique constraints, including payment dates, roles, student IDs, and member/month/year dues. | Helps the database find records efficiently and enforces data integrity. |
| Cache for _which read?_ | No additional application-level read cache is currently documented. | Avoids adding cache complexity or showing stale financial information. |
| `php artisan optimize`, `composer install --no-dev -o` | `Dockerfile` installs production Composer dependencies with optimized autoloading; the Render container startup runs `php artisan optimize`. | Prepares Laravel and Composer for production execution. |
| Minified frontend build | Vue frontend built with Vite for production. | Reduces asset size and helps improve frontend loading performance. |

## 6. Performance Optimization Measurement

**Optimization:** Added `php artisan optimize` to the Docker startup command to cache Laravel's configuration, routes, events, and views.

**Endpoint tested:** `GET /api/payments` (authenticated)

**Method:** Sent one warm-up request, then measured four requests using `curl.exe` and averaged their total response times. The same endpoint and method were used before and after the optimization.

| Measurement | Average response time |
|---|---:|
| Before optimization | 305.2 ms |
| After optimization | 199.1 ms |
| Difference | 106.1 ms faster |
| Average response-time reduction | 34.8% |

The measured average response time decreased from 305.2 ms to 199.1 ms. This is a small sample, so network conditions and server load may affect the result; it is an observed measurement rather than a guarantee of performance.

## 7. Deployment steps

_The exact commands or settings you used, so someone else could redeploy it._
