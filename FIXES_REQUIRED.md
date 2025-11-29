# 🔧 True Blueprint Beds - Required Fixes & Improvements

**Priority Level Guide**:
- 🔴 **CRITICAL** - Must fix before any feature development
- 🟡 **HIGH** - Should fix during Phase 2-3 development
- 🟢 **MEDIUM** - Can fix during later phases
- 🔵 **LOW** - Optional improvements

---

## 🔴 CRITICAL FIXES (Before Building Features)

### 1. Implement Password Hashing
**Current**: bcryptjs installed but passwords stored in plain text in seed
**Required**: Hash passwords before storage

**Files to Create/Modify**:
```typescript
// src/lib/password.ts
import bcrypt from 'bcryptjs';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}
```

**Impact**: HIGH - Security vulnerability if not fixed

---

### 2. Generate Real JWT Secret
**Current**: `.env.example` has placeholder `"generate-with-openssl-rand-base64-32"`
**Required**: Generate actual secret for development

**Command**:
```bash
# Generate secure JWT secret
openssl rand -base64 32

# Add to .env (not committed)
JWT_SECRET="<generated_secret_here>"
NEXTAUTH_SECRET="<different_generated_secret>"
```

**Impact**: HIGH - JWT tokens won't work without real secret

---

### 3. Create Authentication Middleware
**Current**: No `/src/middleware.ts` file
**Required**: Protect API routes and pages

**File to Create**:
```typescript
// src/middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyJWT } from '@/lib/auth';

export async function middleware(request: NextRequest) {
  // Protected API routes
  if (request.nextUrl.pathname.startsWith('/api/')) {
    const authHeader = request.headers.get('authorization');
    const token = authHeader?.replace('Bearer ', '');

    if (!token) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    try {
      const payload = await verifyJWT(token);
      // Add user to request headers
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set('x-user-id', payload.userId);
      requestHeaders.set('x-user-role', payload.role);

      return NextResponse.next({
        request: { headers: requestHeaders }
      });
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid token' },
        { status: 401 }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/api/bookings/:path*',
    '/api/purchase/:path*',
    '/api/messages/:path*',
    '/dashboard/:path*',
    '/admin/:path*',
  ],
};
```

**Impact**: CRITICAL - No route protection without this

---

### 4. Add Input Validation
**Current**: Zod installed but not used
**Required**: Validate all API inputs

**Files to Create**:
```typescript
// src/validators/auth.schema.ts
import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(8, 'Contraseña mínimo 8 caracteres'),
  firstName: z.string().min(2, 'Nombre requerido'),
  lastName: z.string().min(2, 'Apellido requerido'),
  phone: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(1, 'Contraseña requerida'),
});

// src/validators/booking.schema.ts
export const createBookingSchema = z.object({
  propertyId: z.string().cuid(),
  checkInDate: z.string().datetime(),
  checkOutDate: z.string().datetime(),
  guestNotes: z.string().optional(),
});
```

**Impact**: CRITICAL - Prevents invalid/malicious data

---

## 🟡 HIGH PRIORITY FIXES (Phase 2-3)

### 5. Fix Currency Field Naming
**Current**: `priceUSD` in `NightPackage` and `NightPurchase`
**Recommended**: Rename to `price` or `priceCOP` for clarity

**Option A: Rename fields** (breaking change)
```prisma
model NightPackage {
  priceCOP        Decimal // Changed from priceUSD
  // ...
}

model NightPurchase {
  amountPaidCOP   Decimal // Changed from amountPaidUSD
  // ...
}
```

**Option B: Keep USD, handle conversion in code**
```typescript
// src/lib/currency.ts
const USD_TO_COP_RATE = 4000; // Update with real rate

export function usdToCop(usd: number): number {
  return usd * USD_TO_COP_RATE;
}
```

**Impact**: MEDIUM - Affects display but not functionality

---

### 6. Add Night Credit Expiration
**Current**: `UserNightBalance` has no expiration field
**Optional**: Add if business requires it

**Schema Change**:
```prisma
model UserNightBalance {
  id             String   @id @default(cuid())
  userId         String   @unique
  balance        Int      @default(0)
  totalPurchased Int      @default(0)
  totalUsed      Int      @default(0)
  expirationDate DateTime? // NEW FIELD
  updatedAt      DateTime @updatedAt
  // ...
}
```

**Migration**:
```sql
ALTER TABLE "user_night_balances"
ADD COLUMN "expirationDate" TIMESTAMP;
```

**Impact**: LOW - Optional feature

---

### 7. Replace `<a>` with Next.js `<Link>`
**Current**: Homepage uses `<a href>` for internal navigation
**Recommended**: Use Next.js Link for client-side routing

**File to Modify**: `/src/app/page.tsx`
```tsx
// Before
<a href="/propiedades" className="...">

// After
import Link from 'next/link';

<Link href="/propiedades" className="...">
  Explorar Ciudades
</Link>
```

**Impact**: MEDIUM - Better performance and user experience

---

### 8. Add Accessibility to Emojis
**Current**: Emojis used as icons without labels
**Recommended**: Add aria-label for screen readers

**File to Modify**: `/src/app/page.tsx`
```tsx
// Before
<div className="text-3xl mb-4">📶</div>

// After
<div className="text-3xl mb-4" role="img" aria-label="WiFi signal">
  📶
</div>
```

**Impact**: MEDIUM - Improves accessibility compliance

---

## 🟢 MEDIUM PRIORITY IMPROVEMENTS (Phase 4-6)

### 9. Add Error Handling Utilities
**Current**: No centralized error handling
**Recommended**: Create error handler

**File to Create**:
```typescript
// src/lib/errors.ts
export class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 400, 'VALIDATION_ERROR');
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = 'No autorizado') {
    super(message, 401, 'UNAUTHORIZED');
  }
}

export class NotFoundError extends AppError {
  constructor(resource: string = 'Recurso') {
    super(`${resource} no encontrado`, 404, 'NOT_FOUND');
  }
}

// API route error handler
export function handleAPIError(error: unknown) {
  if (error instanceof AppError) {
    return {
      error: error.message,
      code: error.code,
      statusCode: error.statusCode,
    };
  }

  console.error('Unexpected error:', error);
  return {
    error: 'Error interno del servidor',
    statusCode: 500,
  };
}
```

**Impact**: MEDIUM - Improves API consistency

---

### 10. Add Logging Strategy
**Current**: Only `console.log` in seed script
**Recommended**: Structured logging

**File to Create**:
```typescript
// src/lib/logger.ts
type LogLevel = 'info' | 'warn' | 'error' | 'debug';

class Logger {
  log(level: LogLevel, message: string, meta?: Record<string, any>) {
    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level,
      message,
      ...meta,
    };

    if (process.env.NODE_ENV === 'production') {
      // Send to logging service (Datadog, LogRocket, etc.)
      console.log(JSON.stringify(logEntry));
    } else {
      console.log(`[${level.toUpperCase()}] ${message}`, meta || '');
    }
  }

  info(message: string, meta?: Record<string, any>) {
    this.log('info', message, meta);
  }

  warn(message: string, meta?: Record<string, any>) {
    this.log('warn', message, meta);
  }

  error(message: string, meta?: Record<string, any>) {
    this.log('error', message, meta);
  }

  debug(message: string, meta?: Record<string, any>) {
    this.log('debug', message, meta);
  }
}

export const logger = new Logger();
```

**Impact**: MEDIUM - Essential for debugging production

---

### 11. Add Rate Limiting
**Current**: No rate limiting on any endpoints
**Recommended**: Protect from abuse

**File to Create**:
```typescript
// src/lib/rate-limit.ts
import { LRUCache } from 'lru-cache';

type RateLimitOptions = {
  interval: number; // milliseconds
  uniqueTokenPerInterval: number;
};

export function rateLimit(options: RateLimitOptions) {
  const tokenCache = new LRUCache({
    max: options.uniqueTokenPerInterval,
    ttl: options.interval,
  });

  return {
    check: (limit: number, token: string): Promise<void> =>
      new Promise((resolve, reject) => {
        const tokenCount = (tokenCache.get(token) as number) || 0;

        if (tokenCount >= limit) {
          reject(new Error('Rate limit exceeded'));
          return;
        }

        tokenCache.set(token, tokenCount + 1);
        resolve();
      }),
  };
}

// Usage in API routes
const limiter = rateLimit({
  interval: 15 * 60 * 1000, // 15 minutes
  uniqueTokenPerInterval: 500,
});

// In login route:
await limiter.check(5, request.ip); // 5 attempts per 15 min
```

**Dependency to Add**: `npm install lru-cache`

**Impact**: HIGH - Prevents brute force attacks

---

## 🔵 LOW PRIORITY IMPROVEMENTS (Post-MVP)

### 12. Add Content Security Policy
**Current**: Only basic security headers
**Recommended**: Full CSP for XSS protection

**File to Modify**: `/next.config.ts`
```typescript
headers: [
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://js.stripe.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://api.stripe.com wss:",
      "frame-src https://js.stripe.com",
    ].join('; '),
  },
]
```

**Impact**: LOW - Extra security layer

---

### 13. Optimize Database Queries
**Current**: No query optimization yet
**Future**: Add database query monitoring

**Recommendations**:
```typescript
// src/lib/prisma.ts
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development'
    ? ['query', 'info', 'warn', 'error']
    : ['error'],
});

// Monitor slow queries
prisma.$on('query', (e) => {
  if (e.duration > 1000) { // > 1 second
    console.warn('Slow query detected:', {
      query: e.query,
      duration: e.duration,
    });
  }
});
```

**Impact**: LOW - Performance monitoring

---

### 14. Add Testing Infrastructure
**Current**: No tests
**Future**: Add Jest + React Testing Library

**Files to Create**:
```json
// jest.config.js
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
};
```

```typescript
// __tests__/api/auth.test.ts
import { POST } from '@/app/api/auth/register/route';

describe('POST /api/auth/register', () => {
  it('should create a new user', async () => {
    // Test implementation
  });

  it('should reject duplicate email', async () => {
    // Test implementation
  });
});
```

**Dependencies**: `npm install -D jest @testing-library/react @testing-library/jest-dom`

**Impact**: LOW for MVP, HIGH for production

---

## 📋 Quick Fix Checklist

### Before Starting Phase 2 Development
- [ ] Generate real JWT_SECRET (openssl rand -base64 32)
- [ ] Create password hashing utilities (src/lib/password.ts)
- [ ] Create authentication middleware (src/middleware.ts)
- [ ] Create Zod validation schemas (src/validators/*.schema.ts)
- [ ] Create error handling utilities (src/lib/errors.ts)

### During Phase 2-3
- [ ] Replace `<a>` with Next.js `<Link>`
- [ ] Add aria-labels to emoji icons
- [ ] Decide on currency field naming (USD vs COP)
- [ ] Add logging utilities (src/lib/logger.ts)
- [ ] Add rate limiting (src/lib/rate-limit.ts)

### During Phase 4-6
- [ ] Add expiration date to UserNightBalance (optional)
- [ ] Implement comprehensive error handling
- [ ] Add database query monitoring
- [ ] Optimize slow queries

### Post-MVP
- [ ] Add Content Security Policy
- [ ] Set up testing infrastructure
- [ ] Add E2E tests
- [ ] Performance optimization
- [ ] Accessibility audit

---

## 🎯 Estimated Fix Time

| Priority | Fixes | Time Estimate |
|----------|-------|---------------|
| 🔴 Critical (1-4) | 4 fixes | 4-6 hours |
| 🟡 High (5-8) | 4 fixes | 4-6 hours |
| 🟢 Medium (9-11) | 3 fixes | 2-4 hours |
| 🔵 Low (12-14) | 3 fixes | 4-8 hours (post-MVP) |

**Total Pre-MVP Fixes**: 8-12 hours (can be done during feature development)

---

**Note**: None of these fixes block starting development. Critical fixes should be implemented as you build the authentication system (Phase 2). The database schema itself is solid and production-ready.
