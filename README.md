# ADR-001: EasyLearning System Architecture

**Status:** Proposed  
**Date:** 2026-05-21  
**Deciders:** Development Team  
**Context:** Initial architecture design for EasyLearning — an exam prep mobile app targeting HND and BTS students.

---

## Context

EasyLearning needs a robust, scalable architecture that supports 1,000–10,000 active users at launch, with room to grow. The system must deliver:

- A cross-platform mobile app (iOS and Android)
- A searchable database of past exam questions with corrections
- Real-time adaptive quizzes with instant feedback
- Video and text tutorials (including YouTube embeds)
- A GPT-4-powered AI chatbot for personalized help
- A community forum
- Offline content access
- Push notifications
- Progress tracking and analytics

The core constraint is a lean team building quickly, so the architecture must minimize infrastructure management while meeting the 99.9% availability target.

---

## Decision

Build EasyLearning as a **React Native cross-platform app** backed by **Firebase** (Firestore, Auth, Cloud Storage, FCM, Cloud Functions), with **GPT-4 accessed exclusively through a Cloud Functions proxy** — never directly from the client.

---

## Options Considered

### Option A: React Native + Firebase (Recommended)

| Dimension | Assessment |
|---|---|
| Complexity | Low — Firebase handles infra; React Native shares one codebase |
| Cost | Low-to-medium — Firebase free tier covers early growth; pay-as-you-go |
| Scalability | High — Firestore auto-scales; Cloud Functions scale horizontally |
| Team familiarity | High — React Native + Firebase is a widely documented stack |
| Offline support | Good — Firestore has built-in offline persistence |
| Time to ship | Fast — minimal backend boilerplate |

**Pros:**
- Single codebase for iOS and Android
- Firebase handles auth, database, storage, notifications, and serverless compute in one platform
- Firestore's real-time listeners are a natural fit for quiz and forum features
- Cloud Functions provide a secure server layer for GPT-4 calls
- Firebase SDK has native offline caching — critical for students with poor connectivity

**Cons:**
- Vendor lock-in to Firebase/Google Cloud
- Firestore's document model requires careful schema design to avoid expensive reads
- React Native performance can lag behind native apps for animation-heavy UIs (not a major concern here)

---

### Option B: Flutter + Firebase

| Dimension | Assessment |
|---|---|
| Complexity | Low — same Firebase backend, different client framework |
| Scalability | High — same as Option A |
| Team familiarity | Medium — Dart/Flutter has a steeper learning curve than React Native for JS developers |
| UI flexibility | High — Flutter gives finer-grained control over UI |

**Pros:** Better UI performance; strong typing with Dart; growing community  
**Cons:** Smaller talent pool; Dart is less transferable than JavaScript/TypeScript; longer ramp-up for a team already familiar with JS

**Why not chosen:** React Native was selected given its JavaScript/TypeScript ecosystem, which aligns better with the team's existing skills and the wider pool of available tooling.

---

### Option C: Native iOS + Android + Custom Node.js Backend

| Dimension | Assessment |
|---|---|
| Complexity | Very High — two codebases + managing infrastructure |
| Cost | High — server hosting, DevOps overhead |
| Scalability | High — full control, but requires deliberate effort |
| Team familiarity | Low — requires separate iOS and Android expertise |

**Why not chosen:** Doubles the development effort and significantly increases infrastructure complexity. Unsuitable for a lean team targeting a fast launch.

---

## GPT-4 Integration: Architecture Decision

This deserves its own decision record because it directly affects security, cost, and user experience.

### Option 1: Direct API calls from the React Native client

The client holds the OpenAI API key and calls GPT-4 directly.

**Pros:** Simple to implement  
**Cons:**
- API key is exposed in the client bundle — anyone can extract and abuse it
- No server-side rate limiting per user — single student could exhaust the quota
- No cost controls — unbounded spend with no throttle
- No caching — identical questions hit GPT-4 every time

### Option 2: Firebase Cloud Functions as a secure proxy (Recommended)

All GPT-4 calls are made from Cloud Functions. The client calls a Cloud Function endpoint; the function validates the user (via Firebase Auth), applies per-user rate limiting, optionally caches frequent responses, then forwards to the OpenAI API.

**Pros:**
- API key is never exposed to the client
- Rate limiting per authenticated user (e.g., 10 chatbot requests per hour on free tier)
- Response caching for common queries reduces cost significantly
- Centralised logging of chatbot usage for monitoring and abuse detection
- Fallback logic lives in one place (if GPT-4 is down, return a graceful error)

**Cons:** Adds ~50–100ms latency per call (acceptable given the 3-second SLA)

**Decision:** Option 2. GPT-4 is only ever called from Cloud Functions.

---

## Full System Architecture

```
┌─────────────────────────────────────────────┐
│              React Native App                │
│         iOS · Android · Offline              │
└─────┬──────────┬──────────┬──────┬──────────┘
      │ SDK      │ SDK      │ SDK  │ HTTPS
      ▼          ▼          ▼      ▼
┌──────────────────────────────────────────────────────────────┐
│                     Firebase Platform                         │
│                                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────────┐ │
│  │ Firebase │  │Firestore │  │  Cloud   │  │    FCM      │ │
│  │   Auth   │  │    DB    │  │ Storage  │  │ (push → RN) │ │
│  └──────────┘  └──────────┘  └──────────┘  └─────────────┘ │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐ │
│  │              Cloud Functions (BFF)                       │ │
│  │   • GPT-4 proxy     • Rate limiting                     │ │
│  │   • Response cache  • Business logic                    │ │
│  └──────────────────────────┬────────────────────────────┘  │
└──────────────────────────────┼──────────────────────────────-┘
                               │ HTTPS (server-to-server)
                               ▼
                       ┌───────────────┐
                       │  GPT-4 API    │
                       │  (OpenAI)     │
                       └───────────────┘

React Native also embeds YouTube video links directly (no proxy needed).
```

---

## Database Schema Summary

| Collection | Key Fields | Notes |
|---|---|---|
| `users` | id, name, email, password_hash | Firebase Auth handles auth state |
| `pastQuestions` | subject, year, level, question_text, correction_text | Indexed by subject + level for fast queries |
| `tutorials` | topic, type (video/text), resource_url | YouTube URLs stored here |
| `quizzes` | subject, difficulty_level, questions (array) | Adaptive difficulty stored per quiz doc |
| `progress` | user_id, quiz_scores, completed_tutorials | Per-user denormalized for fast dashboard reads |
| `forumPosts` | user_id, post_text, created_at | Ordered by timestamp; paginated |
| `chatbotLogs` | user_id, query, response, timestamp | Audit trail for AI usage monitoring |

---

## Non-Functional Requirements Mapping

| Requirement | Target | How Met |
|---|---|---|
| Availability | 99.9% | Firebase SLA; Cloud Functions auto-restart |
| App load time | < 2 seconds | Firestore offline cache; lazy loading |
| Chatbot response | < 3 seconds | Cloud Functions warm instances; GPT-4 streaming |
| Data encryption | At rest + in transit | Firebase encryption by default; HTTPS enforced |
| Offline access | Core content downloadable | Firestore offline persistence + AsyncStorage |
| GDPR compliance | Required | Firebase data residency config; user deletion API |
| Scalability | 10k+ users | Firestore auto-scales; Cloud Functions scale horizontally |

---

## Offline Strategy

Students often have limited connectivity. The offline strategy uses two layers:

1. **Firestore offline persistence** — automatically caches recently accessed documents. Quiz data, past questions, and progress sync when connectivity returns.
2. **Explicit download** — users can proactively download a subject's past questions and tutorials to local device storage (React Native's file system / AsyncStorage). Downloaded content is available without any network.

Cloud Functions and the GPT-4 chatbot require connectivity and are gracefully disabled when offline, with a clear user message.

---

## Freemium Architecture Considerations

The freemium model (basic free, premium paid) is enforced at the Cloud Functions layer:

- A `subscriptionTier` field on the `users` document controls access
- Cloud Functions check tier before serving premium content (advanced tutorials, unlimited chatbot)
- Firebase Security Rules prevent clients from directly accessing premium Firestore documents

---

## Consequences

**What becomes easier:**
- Rapid iteration — Firebase handles infrastructure; team focuses on product
- Cross-platform feature parity — one React Native codebase
- Secure AI integration — GPT-4 key never touches the client
- Content moderation — all forum posts and chatbot logs are server-accessible

**What becomes harder:**
- Complex relational queries — Firestore is a document store, not a relational DB; some queries require denormalization
- Cost visibility — Firebase usage can be hard to predict at scale; budget alerts must be configured from day one
- Vendor migration — moving off Firebase later would require significant re-architecture

**What we'll need to revisit:**
- If the user base grows beyond 100k, evaluate whether Firestore read costs justify moving heavy analytics to BigQuery
- If the AI chatbot becomes a core engagement driver, consider a dedicated context/memory layer beyond simple per-session chat
- Evaluate whether a CDN (e.g., Cloudflare) is needed in front of Cloud Storage for media delivery at scale

---

## Action Items

1. [ ] Set up Firebase project with Firestore, Auth, Storage, FCM, and Cloud Functions enabled
2. [ ] Initialise React Native project with Expo or React Native CLI; configure Firebase SDK
3. [ ] Implement Firebase Auth flows (email/password + Google SSO)
4. [ ] Design and seed Firestore collections with initial past questions data
5. [ ] Build Cloud Functions proxy for GPT-4 with per-user rate limiting (10 req/hour free tier)
6. [ ] Configure Firebase Security Rules to enforce freemium content access
7. [ ] Enable Firestore offline persistence in the React Native client
8. [ ] Set up FCM for push notifications (exam reminders, new quiz alerts)
9. [ ] Configure Firebase budget alerts to prevent unexpected cost overruns
10. [ ] Write integration tests for the GPT-4 proxy Cloud Function before going live

---

*This ADR covers the initial architecture for EasyLearning v1. Revisit when monthly active users exceed 50,000 or when a new major feature area (e.g., live study rooms, AI-generated questions) is scoped.*


