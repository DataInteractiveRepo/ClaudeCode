# RoomViz AI — MVP Product Specification
## For Automated AI Developer Implementation

**Version:** 1.0  
**Product:** RoomViz AI  
**Tagline:** From floor plan to client-approved colour palette — in minutes, not days.  
**Target Users:** Independent colour consultants and interior designers (firms 1–10 people)

---

## 1. Product Overview

RoomViz AI is a B2B SaaS platform that enables colour consultants and interior designers to:

1. Upload a 2D architectural floor plan (PDF/image)
2. Select rooms from that plan
3. Assign exact manufacturer paint colours (multi-brand) to walls, ceiling, trim
4. Assign fixture/finish materials (flooring, tile, countertops)
5. Generate photorealistic AI room visualizations with accurate colour rendering
6. Share a white-labelled client approval portal
7. Export approved colour specification documents (PDF/Excel) for contractor handoff

**Core differentiator:** Every competing tool requires an existing room photograph. RoomViz AI works from architectural plans — before a space is built or painted.

---

## 2. User Personas

### Primary: The Colour Consultant
- Independent professional, 1–3 person business
- Works on residential new builds and renovations
- Charges $150–$500/session for colour consultation
- Currently uses paint chips, mood boards, and maybe a single-brand AR app
- Biggest pain: clients can't visualise from chips; revision cycles are costly
- Tech comfort: moderate — uses email, iPad, basic design apps

### Secondary: The Interior Design Firm
- Small firm, 2–10 designers
- Works on both residential and commercial fitouts
- Uses SketchUp, AutoCAD, or hand-drawn plans
- Needs to produce client presentations and get approvals before procurement
- Biggest pain: rendering takes hours (Enscape/V-Ray) or costs money (outsourced CGI)
- Tech comfort: high

---

## 3. MVP Feature Set (Phase 1)

### 3.1 Authentication & Onboarding
- [ ] Email/password sign up + login
- [ ] Google OAuth
- [ ] Onboarding wizard: "What do you do?" (colour consultant / interior designer / architect)
- [ ] 14-day free trial, no credit card required
- [ ] Brand/business name entry (used in client portal white-labelling)

### 3.2 Project Management
- [ ] Create a project (project name, client name, property address, room count)
- [ ] Project dashboard listing all projects with status badges (Draft / In Progress / Awaiting Approval / Approved)
- [ ] Archive/delete projects
- [ ] Duplicate project (to reuse colour schemes across similar properties)

### 3.3 Floor Plan Import
- [ ] Upload floor plan as PDF, JPG, or PNG
- [ ] Auto-detect room regions using computer vision (OpenCV/Roboflow boundary detection)
- [ ] Manual room labelling override — click to name rooms (Living Room, Master Bedroom, Kitchen, etc.)
- [ ] Support for multi-floor plans (Ground Floor / First Floor tabs)
- [ ] Room dimension extraction (approximate m² from plan scale)

### 3.4 Colour Selection Engine
- [ ] Multi-brand paint library (MVP brands: Dulux, Taubmans, Resene, Haymes, Farrow & Ball)
- [ ] Searchable by colour name, code, hex value, or brand
- [ ] Filter by: LRV range, warm/cool/neutral undertone, colour family
- [ ] "Curated palettes" — pre-built professional colour schemes (10–15 starter palettes)
- [ ] Save custom palettes to a library
- [ ] Assign colours per surface per room:
  - Walls (single colour or feature wall)
  - Ceiling
  - Trim/Skirting/Doors
- [ ] Visual swatch display with hex preview

### 3.5 Fixture & Finish Selection (MVP lite)
- [ ] Flooring material selector (timber, tile, carpet, polished concrete — general categories)
- [ ] Benchtop/countertop material (stone, laminate, timber, tile)
- [ ] Cabinetry colour (paint or laminate finish)
- [ ] Rendered as texture overlays in the AI visualization

### 3.6 AI Visualization Generation
- [ ] "Generate Visualization" button per room
- [ ] AI generates 3 photorealistic renders per room:
  - Daytime natural light (north/south orientation toggle)
  - Evening ambient light
  - Architectural overview (wider angle)
- [ ] Render engine: Stable Diffusion XL + ControlNet (Canny + Depth) with interior design LoRA
- [ ] Colour accuracy mode: paint brand hex values injected as conditioning prompts with LRV calibration
- [ ] Generation time target: < 30 seconds per render
- [ ] Watermarked on free tier; unwatermarked on paid
- [ ] Download individual renders (PNG, 2K resolution)

### 3.7 Colour Scheme Comparison
- [ ] Side-by-side comparison of up to 4 colour scheme variants per room
- [ ] "Colour story" view — see all rooms of the project on a single screen with their assigned palettes
- [ ] Toggle feature wall on/off
- [ ] LRV indicator shown per colour (helps explain light impact to clients)

### 3.8 Client Approval Portal
- [ ] One-click "Share with Client" generates a unique URL (no login required for client)
- [ ] White-labelled with designer's brand name and logo
- [ ] Client sees: rendered rooms + colour names/codes + fixture selections
- [ ] Client can: leave comments per room, mark rooms as "Approved" or "Request Change"
- [ ] Designer receives email notification on client activity
- [ ] Client approval status dashboard for designer

### 3.9 Specification Export
- [ ] "Generate Spec Sheet" on project approval
- [ ] PDF export: room-by-room breakdown, paint brand + code + name + LRV, surface (walls/ceiling/trim), fixture specifications, quantity estimate (litres based on m² extraction)
- [ ] Excel/CSV export: same data in spreadsheet format for quantity surveying
- [ ] Spec sheet branded with designer's logo and client name

---

## 4. MVP Feature Set (Phase 2 — Post-Launch)

- [ ] AI video walkthrough generation (Runway Gen-4 or Kling API integration)
- [ ] DWG/DXF file import (AutoCAD format) with automated room polygon extraction
- [ ] Multi-seat team accounts
- [ ] Client login accounts (persistent portal with notification history)
- [ ] Stripe payment integration for designers to bill clients through the platform
- [ ] Material library expansion (specific product SKUs from Bunnings, Tile Heaven, etc.)
- [ ] API for integration with Houzz Pro, Canoa Supply, ARKI
- [ ] Mobile app (iOS) for on-site colour selection with phone camera

---

## 5. Technical Architecture

### 5.1 Frontend
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS + shadcn/ui component library
- **State Management:** Zustand or React Context
- **File Upload:** react-dropzone with server-side storage
- **Canvas/Annotation:** Fabric.js or Konva.js for floor plan interaction (room labelling, clicking regions)
- **Language:** TypeScript throughout

### 5.2 Backend
- **Framework:** Next.js API routes + tRPC for type-safe API layer
- **Database:** PostgreSQL (Supabase or PlanetScale)
- **ORM:** Prisma
- **Authentication:** NextAuth.js (v5) with email + Google provider
- **File Storage:** AWS S3 or Supabase Storage (floor plans, generated renders)
- **Queue:** BullMQ + Redis (for async AI render jobs)
- **Email:** Resend (transactional + notifications)

### 5.3 AI Pipeline
```
Input: Floor plan image (PDF/PNG) + Room colour assignments

Step 1 — Floor Plan Processing
  - PDF → PNG conversion (pdf2image / Ghostscript)
  - OpenCV: edge detection → room boundary polygon extraction
  - Room label assignment (manual UI + optional OCR via Tesseract)
  - Room area estimation from detected boundaries + user-input scale

Step 2 — Room Image Synthesis
  - ControlNet MLSD: detect structural lines from floor plan region
  - ControlNet Depth: estimate depth from 2D room polygon geometry
  - Stable Diffusion XL: conditioned on:
    - Detected room structure (ControlNet)
    - Paint colour hex values (colour conditioning prompt)
    - Room type (bedroom/kitchen/living — style conditioning)
    - Lighting preset (day/evening)
    - Fixture/finish texture overlays

Step 3 — Colour Calibration
  - Target hex → LAB colour space conversion
  - Post-processing: colour grading to ensure generated renders match
    paint brand LRV within ±5% tolerance
  - Metameric shift simulation: re-render with warm vs. cool light profiles

Step 4 — Output
  - 3 renders per room (1024×1024 → upscaled 2K via Real-ESRGAN)
  - Stored in S3; presigned URLs served to client
```

### 5.4 Paint Brand Color Libraries
```
Data structure per paint colour:
{
  id: string,
  brand: "dulux" | "taubmans" | "resene" | "haymes" | "farrow_ball",
  name: string,           // e.g., "Lexicon Quarter"
  code: string,           // e.g., "W14D2"
  hex: string,            // e.g., "#F2EDE4"
  rgb: [R, G, B],
  lrv: number,            // Light Reflectance Value 0–100
  undertone: "warm" | "cool" | "neutral",
  family: "white" | "grey" | "beige" | "blue" | "green" | ... ,
  finish_availability: ["flat", "low_sheen", "semi_gloss", "gloss"]
}
```
Paint libraries to be scraped/sourced from official brand colour APIs or colour chart PDFs. Store in PostgreSQL. Seed database with ~500 colours per brand (top 5 brands = 2,500 colours MVP).

### 5.5 Infrastructure
- **Hosting:** Vercel (frontend + API routes) + separate GPU inference server
- **AI Inference:** Either (a) Modal.com for serverless GPU inference, or (b) self-hosted A100/H100 on RunPod/Vast.ai for cost control at scale
- **CDN:** Cloudflare for asset delivery
- **Monitoring:** Sentry (errors) + Posthog (product analytics)
- **Payments:** Stripe Billing (subscriptions + metered usage)

---

## 6. Data Models

### User
```prisma
model User {
  id          String   @id @default(cuid())
  email       String   @unique
  name        String?
  role        UserRole @default(CONSULTANT)
  plan        Plan     @default(FREE)
  brandName   String?
  brandLogo   String?  // S3 URL
  createdAt   DateTime @default(now())
  projects    Project[]
}

enum UserRole { CONSULTANT DESIGNER ARCHITECT ADMIN }
enum Plan { FREE STARTER PROFESSIONAL STUDIO }
```

### Project
```prisma
model Project {
  id            String        @id @default(cuid())
  userId        String
  user          User          @relation(fields: [userId], references: [id])
  name          String
  clientName    String
  address       String?
  status        ProjectStatus @default(DRAFT)
  shareToken    String?       @unique  // for client portal
  floorPlanUrl  String?       // S3 URL
  rooms         Room[]
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt
}

enum ProjectStatus { DRAFT IN_PROGRESS AWAITING_APPROVAL APPROVED ARCHIVED }
```

### Room
```prisma
model Room {
  id            String          @id @default(cuid())
  projectId     String
  project       Project         @relation(fields: [projectId], references: [id])
  name          String          // "Living Room"
  polygon       Json            // [{x, y}] room boundary coordinates
  areaM2        Float?          // estimated from polygon
  colours       RoomColour[]
  fixtures      RoomFixture[]
  renders       Render[]
  clientStatus  ApprovalStatus  @default(PENDING)
  clientComment String?
}

enum ApprovalStatus { PENDING APPROVED CHANGE_REQUESTED }
```

### RoomColour
```prisma
model RoomColour {
  id          String      @id @default(cuid())
  roomId      String
  room        Room        @relation(fields: [roomId], references: [id])
  surface     Surface     // WALLS | CEILING | TRIM | FEATURE_WALL
  paintId     String
  paint       Paint       @relation(fields: [paintId], references: [id])
}

enum Surface { WALLS CEILING TRIM FEATURE_WALL }
```

### Paint
```prisma
model Paint {
  id          String  @id @default(cuid())
  brand       String
  name        String
  code        String
  hex         String
  lrv         Float
  undertone   String
  family      String
  RoomColour  RoomColour[]
}
```

### Render
```prisma
model Render {
  id          String        @id @default(cuid())
  roomId      String
  room        Room          @relation(fields: [roomId], references: [id])
  lighting    LightingMode
  url         String        // S3 presigned or public CDN URL
  generatedAt DateTime      @default(now())
  jobId       String?       // BullMQ job ID
}

enum LightingMode { DAYLIGHT_NATURAL EVENING_AMBIENT ARCHITECTURAL }
```

---

## 7. User Flow (Core Journey)

```
1. Designer signs up → 14-day trial → onboarding wizard
   ↓
2. Creates new project → enters client name + property address
   ↓
3. Uploads floor plan PDF
   ↓
4. System auto-detects rooms (computer vision)
   → Designer labels any mis-identified rooms
   ↓
5. Selects first room → Colour Selection panel opens
   → Searches paint library → selects wall colour
   → Selects ceiling colour (default: white)
   → Selects trim colour
   → Optionally adds feature wall
   ↓
6. Selects fixture finishes (flooring, countertop)
   ↓
7. Clicks "Generate Visualization"
   → 3 renders generated in ~30 seconds
   → Shown in side-by-side comparison view
   ↓
8. Repeats for all rooms
   ↓
9. Reviews "Colour Story" view (all rooms together)
   ↓
10. Clicks "Share with Client"
    → Unique URL generated → email sent to client
    ↓
11. Client reviews renders in white-labelled portal
    → Approves rooms or requests changes
    ↓
12. Designer is notified of client decisions
    → Makes adjustments → regenerates as needed
    ↓
13. All rooms approved → Designer exports Spec Sheet PDF
    → Handoff to builder/painter/procurement
```

---

## 8. Pricing & Monetisation

### Tier Structure

| Plan | Price | Renders/mo | Projects | Brands | Portal | Spec Export | Users |
|---|---|---|---|---|---|---|---|
| Free Trial | $0 (14 days) | 20 | 2 | 2 | Watermarked | No | 1 |
| Starter | $49/mo | 50 | 5 | All | White-labelled | PDF | 1 |
| Professional | $99/mo | 200 | Unlimited | All | White-labelled | PDF + Excel | 1 |
| Studio | $199/mo | Unlimited | Unlimited | All | White-labelled + custom domain | PDF + Excel + API | 3 |

**Annual discount:** 20% off (2 months free)

**Overage renders:** $0.40/render beyond plan limit (auto-billed)

### Unit Economics (Target)

- AI generation cost per render: ~$0.08–0.15 (GPU inference)
- Starter plan: 50 renders × $0.12 avg = $6 COGS + ~$8 SaaS platform = $14 total COGS vs $49 revenue = 71% gross margin
- Professional plan: 200 renders × $0.12 = $24 COGS + $10 platform = $34 vs $99 = 66% gross margin
- Studio: unlimited renders capped at ~400/mo avg usage assumption = $48 COGS + $12 = $60 vs $199 = 70% gross margin

---

## 9. Non-Functional Requirements

- **Performance:** Render generation < 30s (P90), page load < 2s (P95)
- **Availability:** 99.5% uptime SLA (Starter/Pro), 99.9% (Studio)
- **Security:** SOC 2 Type I (Year 1 target), HTTPS everywhere, JWT tokens, S3 presigned URLs (never public)
- **Accessibility:** WCAG 2.1 AA for client portal (client-facing surface)
- **Browser support:** Chrome, Firefox, Safari, Edge (latest 2 versions); no IE
- **Mobile:** Client portal responsive on iOS/Android; Designer app desktop-first with tablet support

---

## 10. Success Metrics (MVP KPIs)

| Metric | Target (Month 3) | Target (Month 6) |
|---|---|---|
| Signed up users | 200 | 800 |
| Paid subscribers | 40 | 200 |
| Trial-to-paid conversion | 20% | 25% |
| Renders generated/day | 150 | 600 |
| Client portals opened | 100 | 400 |
| NPS | ≥ 40 | ≥ 55 |
| MRR | $3,200 | $16,000 |
| Churn rate | < 8%/mo | < 5%/mo |

---

## 11. Implementation Phases

### Phase 0 — Foundation (Weeks 1–2)
- Next.js app scaffold with authentication
- Database schema + Prisma migrations
- S3 storage setup
- Stripe integration skeleton
- Base UI component library

### Phase 1 — Core Product (Weeks 3–6)
- Floor plan upload + room detection pipeline
- Paint colour database (seed 2,500 colours across 5 brands)
- Colour assignment UI (room × surface × paint)
- AI render pipeline (SD XL + ControlNet setup)
- Basic render display

### Phase 2 — Client Workflow (Weeks 7–9)
- Client approval portal (share link, approve/comment)
- Colour story multi-room view
- Spec sheet PDF export
- Email notifications

### Phase 3 — Productisation (Weeks 10–12)
- Subscription billing (Stripe)
- Watermarking on free tier
- Onboarding flow + guided first project
- Performance optimization (queue management, render caching)
- Analytics (Posthog)

### Phase 4 — Launch Prep (Week 13–14)
- Beta with 20 colour consultants
- Bug fixes + UX polish
- Landing page + GTM campaign launch
- Pricing page activation

---

## 12. Dependencies & Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| AI render colour accuracy insufficient | Medium | High | Fine-tune LoRA on colour-accurate interior datasets; add post-processing colour grading |
| Floor plan room detection accuracy poor | Medium | Medium | Allow manual room labelling as fallback; invest in training data |
| Paint brand colour libraries require licensing | Low-Medium | Medium | Use publicly available colour charts; contact brands for API partnerships |
| GPU inference costs exceed projections | Low | Medium | Usage caps per plan; monitor and optimize model quantisation |
| Competitor (Houzz/SW) launches plan-based tool | Low | High | Speed to market + brand partnerships + workflow depth |
| Modsy-style over-engineering | Low | High | Strict MVP scope — no human designers on payroll; software only |
