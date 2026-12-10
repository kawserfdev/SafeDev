# SafeDev Technologies — Phase 09B Privacy Policy Content Specification (Review Draft)

- **Date:** 10 December 2026
- **Implementation File:** `src/app/privacy/page.tsx`
- **Status:** `REVIEW-ONLY DRAFT — NOT LEGALLY APPROVED`
- **Metadata Lock:** `robots: { index: false, follow: false }` preserved on both `src/app/layout.tsx` and `src/app/privacy/page.tsx`.

---

## 1. Content Integrity Principles Applied

1. **Strict Separation of Current vs. Planned Behavior:** Every operational section distinguishes verified current `local-preview` behavior (zero DB writes, zero email delivery, zero cookies/analytics) from planned future systems (Supabase, Resend, hosting, `/admin/*`).
2. **Zero Fabricated Legal Claims:** No GDPR, CCPA, Bangladesh legal compliance, SOC 2, ISO 27001, physical street address, registered corporate entity suffix, phone number, or arbitrary retention duration is invented.
3. **Explicit Placeholders:** Every unconfirmed owner or legal item is visibly tagged with `OWNER CONFIRMATION REQUIRED` or `LEGAL REVIEW REQUIRED`.
4. **Resend Honesty Rule:** Records only that the owner holds an existing Resend account; explicitly states Resend is not integrated, no sending domain is verified, and no email data is currently processed by Resend.

---

## 2. Section-by-Section Content Map (15 Required Elements)

| Page Element / Section | Heading & Anchor ID | Summary of Verified Content Included | Pending Placeholders Marked |
| :--- | :--- | :--- | :--- |
| **Page Title & Review Banner** | `Privacy Policy` (`#privacy-page-title`) | Document status chips (Review-Only Draft, Legal Review: Pending, Effective Date: Pending, Mode: Local Preview) and prominent warning banner explaining draft status. | `OWNER CONFIRMATION REQUIRED`, `LEGAL REVIEW REQUIRED` |
| **01. Introduction and Scope** | `#introduction-scope` | Identifies SafeDev Technologies (`Dhaka, Bangladesh - serving clients internationally`), notes `safedev.technology` as the owner-approved planned canonical domain (`src/config/site.ts` still shows `safedevtechnologies.com` pending Phase 13), explains current local-preview/non-indexed status, and defines intended scope (public site + `/contact`, excluding separate client NDAs). | Legal entity name, registration jurisdiction, physical address (`OWNER CONFIRMATION REQUIRED`), canonical domain cutover (`OD-01`) |
| **02. Information We Collect** | `#information-collected` | Documents zero browsing cookies/trackers based on source inspection and live local HTTP evidence; lists exact bounded `/contact` fields (`name`, `email`, optional `company`, `problem`, optional `serviceContext`); notes free-text `problem` can contain user-submitted personal information and advises against unnecessary sensitive data; notes file-upload rejection; notes Vercel/hosting log retention is not yet verified in production. | Hosting log retention (`OD-01`) |
| **03. Contact Form Submissions** | `#contact-forms` | Side-by-side table comparing Current Local Preview (local validation, zero persistent database storage, zero email) vs. Planned Future Live Mode (proposed Supabase `project_inquiries` + proposed email notification). | None beyond clearly labeled inactive future state |
| **04. How We Use Information** | `#how-we-use` | States current validation-only use; lists planned future inquiry response, triage, anti-abuse, and request-fulfillment uses; confirms zero data selling or behavioral advertising. | Jurisdiction-specific lawful bases (`LEGAL REVIEW REQUIRED`) |
| **05. Storage and Protection** | `#storage-protection` | Lists verified current controls (`route.ts` guards, `no-store`, zero-PII redirect, `poweredByHeader: false`, zero client secrets) separately from planned controls (HTTP headers, rate limiting, RLS, audit logs). Explicitly disclaims certifications. | Incident response, monitoring, DB backup/recovery (`OD-07`) |
| **06. Service Providers & Third Parties** | `#service-providers` | Confirms zero active data processors today (notes external LinkedIn link); lists owner-selected planned providers: Supabase (`gxofiooshytssdgvrwxw` selected for Production + separate Dev/Staging required, not connected), Resend (selected by owner, not integrated, no sending domain verified), Cloudflare (selected for rate-limiting planning), and Vercel/hosting (not verified in production). | `OD-01`, `OD-02`, `OD-04`, `P08-R03` |
| **07. Email Communications** | `#email-communications` | Confirms zero email notifications or newsletters are sent today; notes Resend is owner-selected but planned/inactive; describes planned internal inquiry notifications only once integration and sending-domain verification are completed. | Integration, sending-domain verification (`OD-03`/`OD-04`) |
| **08. Cookies & Similar Technologies** | `#cookies-technologies` | Confirms zero cookies, zero `localStorage`/`sessionStorage` tracking, and zero analytics scripts today based on actual source inspection and live local HTTP evidence; notes planned cookie-free public pages and strictly necessary staff auth cookies for future `/admin/*`. | Future analytics only if separately authorized & legally reviewed |
| **09. Data Retention and Deletion** | `#retention-deletion` | States verbatim: *"SafeDev does not currently retain contact inquiries in a persistent application database. Temporary processing and infrastructure-level logging may still occur. A formal retention and deletion schedule has not yet been approved."* | Retention & deletion schedule (`OWNER CONFIRMATION REQUIRED`, `LEGAL REVIEW REQUIRED`) |
| **10. Access Restrictions & Admin Handling** | `#access-restrictions` | Confirms no public user account, admin panel, or admin authentication exists today; notes `viewer` inquiry PII restriction is owner-approved for future RBAC implementation alongside invite-only auth (`safedevtech@gmail.com` initial Super Admin) and PII-redacted `audit_logs`. | Future Phase 10+ implementation & verification |
| **11. Individual Privacy Requests** | `#privacy-requests` | Notes zero stored database records exist today; outlines planned access/correction/deletion request path via Section 14 contact; explicitly disclaims statutory compliance claims until counsel reviews. | Verification steps, SLA, statutory rights notices (`OWNER CONFIRMATION REQUIRED`, `LEGAL REVIEW REQUIRED`) |
| **12. International Processing** | `#international-processing` | Notes Bangladesh operating base and zero current international transmission; explains potential future cross-border processing once cloud providers are configured. | Hosting/DB regions & transfer safeguards/DPAs (`OWNER CONFIRMATION REQUIRED`, `LEGAL REVIEW REQUIRED`) |
| **13. Changes to This Policy** | `#policy-changes` | Explains pre-launch draft status, future effective-date/versioning commitment, and explicit pending effective date metadata block. | Effective date (`OWNER CONFIRMATION REQUIRED`) |
| **14. Contact for Privacy Questions** | `#privacy-contact` | Lists verified brand/location and existing LinkedIn + local `/contact` links; marks registered legal entity, physical address, and dedicated privacy-request email as `OWNER CONFIRMATION REQUIRED`, explicitly noting the planned Contact recipient (`safedevtech@gmail.com`) is not automatically approved for privacy requests. | Legal entity, physical address, dedicated privacy-request email (`OWNER CONFIRMATION REQUIRED`) |
