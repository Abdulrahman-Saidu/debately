# Verdict Arena

DEBATELY — Design & Build Specification for Lovable

Product: Debately — AI-officiated, gamified debate platform (ELO-style ranking) Stack: React + TypeScript (Lovable) — frontend for existing Node/TS/Supabase/LiveKit backend Tone: "Chess.com seriousness meets courtroom drama." Confident, dark, competitive, slightly theatrical at the moment of verdict.

Build note: verdict generation calls an LLM per debate section. Wire this against a working key/quota before shipping the verdict screens — this previously stalled on OpenAI billing, so confirm that's resolved first.

0. NON-NEGOTIABLE RULES FOR LOVABLE

Read this section before generating anything. These are hard constraints, not suggestions.

Tokens only. Every color, spacing, radius, and font size must come from the token tables in Section 1. Never hardcode a hex value or a raw px number inline in a component. If a value isn't in the token table, it doesn't exist yet — ask for it, don't invent it.

One component, many variants. Build a single <Button>, <Card>, <Avatar>, <Badge>, <StatChip> etc. and vary them with props. Never create HomeButton, ProfileButton, SettingsButton as separate components.

8px grid, always. All spacing/padding/margins must be multiples of 4 (with 8 as the base rhythm). No arbitrary 13px/17px gaps.

One icon set. Use lucide-react exclusively, 20px in dense UI (sidebar, tags), 24px in primary actions. Never mix icon styles or weights.

Every screen without the sidebar/bottom-nav MUST have a top-left circular back button. No exceptions. Never rely on browser back. This applies to: auth screens, onboarding, loading screen, countdown screen, the Debate Room itself, voting screen, verdict screen, settings sub-pages, and any modal-as-page.

Team color coding is fixed and global. Team A = Purple family (primary tokens). Team B = Amber family (secondary tokens). This mapping never flips across the app — not in the debate room, not in transcripts, not in history, not in verdict screens.

Every rating change is shown with direction + color + number. Green ▲ for gains, red ▼ for losses, e.g. ▲ +14. Never show a bare number.

44×44px minimum tap target on every interactive element, mobile and desktop alike.

No lorem ipsum. Use real, plausible debate topics and usernames matching the tone (see Section 9, Content Voice).

No dead ends. Every empty state (no debates yet, no friends, no notifications) gets an illustrated empty state with a clear CTA — never a blank white/dark void.

Motion tokens only — see Section 6. Don't free-hand transition durations or easing curves.

Locked/future features are visible, not hidden. Anything not in MVP scope (Section 10) is shown grayed-out with a "Coming Soon" ribbon rather than omitted — this is intentional product strategy, not laziness.

Mobile quick-debate action is a fixed floating pill, not a 6th nav icon. It sits above the bottom nav bar, is always visible, and content scrolls underneath it (see Section 3.2).

Accessibility floor: WCAG AA contrast, focus-visible rings on every interactive element, and no information conveyed by color alone (always pair color with an icon or label — critical for the red mic-timer state and the win/loss indicators).

1. FOUNDATIONS

1.1 Color Tokens

Base palette (given):

Token Hex primary-900 #34117E primary-700 #491AB1 primary-500 #6631DB primary-400 #7B45F0 primary-300 #A981FF primary-200 #B796FE primary-100 #D0BCFC

Extended system tokens (built to work with the above on a dark canvas, chess.com-style — neutral dark background, not a purple background, so the purple pops as an accent rather than causing eye fatigue):

Token Hex Use bg-canvas #121016 App background bg-surface #1C1830 Cards, panels, sidebar bg-elevated #241F3D Modals, popovers, active row border-subtle rgba(255,255,255,0.08) Dividers, card outlines border-strong rgba(255,255,255,0.16) Input borders, focus states text-primary #F5F3FA Headlines, primary copy text-secondary #B7AFC9 Body copy, labels text-muted #79728F Timestamps, placeholders team-a primary-500 #6631DB Team A / Player A everywhere team-a-soft primary-100 #D0BCFC Team A tints, backgrounds team-b #F0A84B Team B / Player B everywhere team-b-soft #FBDDB0 Team B tints, backgrounds success #3FCF8E Wins, true claims, rating gains danger #FF4D5E Losses, false claims, mic-timeout warning #FFC53D Fallacy flags, draws, streaks live-pulse #FF3B5C "LIVE" dot/badge only

Buttons use primary-500 as the default fill (chess.com's green, but ours), primary-400 on hover, primary-700 on active/pressed.

1.2 Typography

Apple-adjacent system stack (real SF Pro isn't web-licensable, so this gives the same geometry on Apple devices and a matched fallback everywhere else):

font-family: -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", Roboto, sans-serif;


Import Inter (400/500/600/700/800) as the loaded webfont; it's metric-compatible enough with SF Pro that the fallback chain feels seamless.

Style Size / Line-height Weight Use Display 40 / 48 800 Verdict/winner reveal only H1 32 / 40 700 Page titles H2 24 / 32 700 Section headers H3 20 / 28 600 Card titles Body Lg 16 / 24 500 Primary body text Body 14 / 20 400 Default UI text Caption 12 / 16 500 Labels, timestamps, chips Mono-numeric tabular-nums 600 Ratings, timers, countdowns (always tabular so digits don't jitter)

1.3 Spacing & Radius

Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64

Radius: sm 8px (chips, inputs) · md 12px (buttons) · lg 16px (cards) · xl 24px (modals, hero panels) · pill 999px (badges, FAB)

1.4 Elevation

Shadows are soft and purple-tinted, never pure black:

shadow-sm: 0 2px 8px rgba(52,17,126,0.24)

shadow-md: 0 8px 24px rgba(52,17,126,0.32)

shadow-lg: 0 16px 48px rgba(52,17,126,0.4) — reserved for the verdict/winner reveal card

2. LAYOUT SYSTEM (mirrors Chess.com's structure, re-skinned)

2.1 Desktop Sidebar (persistent, left, 240px)

Top to bottom, exactly this order:

Logo lockup — mark + "Debately" wordmark, 24px height

Primary nav (icon 20px + label, 44px row height, active state = bg-elevated + team-a left accent bar + icon in primary-300):

Home

Debate (opens the Quick Debate / Create Debate split, see 4.5)

Watch Live

Topics (topic library — equivalent of Chess.com's "Learn")

Rankings (leaderboard — equivalent of "Train")

Community

More (overflow: reports, help, about)

Upsell card — "Debately Pro" (equivalent of chess.com's "Free Trial"), teal-to-purple gradient, dismissible

(pushed to bottom via flex)

Search row — magnifying-glass icon + "Search" label, opens global search overlay

User row — avatar (32px, circular) + username + small rating chip, clicking opens own profile

Icon row (4 icons, 20px, equal spacing): Friends (badge count), Inbox (badge count), Notifications (badge count), Settings (gear — opens Settings, always last item, bottom-right of the row)

2.2 Mobile Bottom Navigation

5 fixed icons, 56px bar height, safe-area padding respected:

Home · Topics · Watch · Rankings · More

Floating Quick Debate pill: a separate fixed element, centered horizontally, sitting 12px above the bottom nav bar, pill radius, primary-500 fill, bolt icon + "Quick Debate" label, shadow-md. It does not scroll away — page content scrolls underneath/behind it. This is not one of the 5 nav icons; it's an always-present floating CTA, same idea as a FAB but pill-shaped and labeled.

2.3 Back Button (universal rule)

36px circular button, bg-surface fill, chevron-left icon, top-left, 16px inset from edges, always present on any screen not showing the sidebar/bottom-nav (see rule #5 above for the exact list).

3. CORE COMPONENTS

<Button>: variants primary | secondary | ghost | danger, sizes sm | md | lg, always radius-md, always 44px min height on md/lg.

<RatingChip>: rounded pill, shows numeric rating + tiny sparkline trend, color-neutral (bg-elevated) unless showing a live delta (then success/danger colored).

<TeamTag>: A / B / A1 / A2 / B1 / B2 — 24px circular chip, colored per Section 1.1 team tokens, used identically in the debate room, transcript, and history.

<TimerRing>: circular SVG progress ring around a participant's avatar. Default primary-300 stroke. At ≤10s remaining: stroke animates to danger, pulses at 1s interval, and the numeric countdown inside scales from 16px → 40px linearly as it approaches 0 (see Section 5.3).

<VerdictBadge>: Fact ✓ (success), False ✕ (danger), Fallacy ⚠ (warning) — icon + label, never color alone.

<LiveBadge>: small pulsing red dot + "LIVE" + viewer count, top-left of any live surface.

<ComingSoonRibbon>: diagonal ribbon, bg-elevated + text-muted, "Coming Soon" — overlays locked feature cards.

<EmptyState>: centered illustration slot + H3 + body + primary CTA button.

4. SCREEN SPECIFICATIONS

4.1 Sign Up / Sign In

Centered card (max-width 420px) on bg-canvas, logo above card. Mirrors the Chess.com auth pattern exactly:

Sign Up: primary "Continue with Email" button, divider "OR", then Google / Apple secondary buttons (full width, bg-surface, icon left-aligned)

Sign In: username + password fields (icon-prefixed inputs), "Remember me" checkbox + "Forgot Password?" link on one row, primary "Log In" button, divider, social login row, footer link "New? Sign up and start debating."

No sidebar here → back button top-left returns to marketing/landing.

4.2 Onboarding (Rules & Terms)

Full-screen, back button top-left, progress dots at top-center (3–4 steps). Each step: large illustration/icon top half, H2 headline, short body copy explaining one mechanic (e.g. "Your mic has a clock," "AI calls the fouls," "Vote, then see the full verdict"). Final step: Terms & Rules checkbox + "I'm ready to debate" primary CTA.

4.3 Loading Screen

Full-bleed bg-canvas, centered animated logo mark (subtle pulse/rotate loop), no back button needed (transitional, <2s by design).

4.4 Home

Left/main column (mirrors Chess.com's home layout):

Streak card: flame icon + "N Day Streak"

Action grid (2×3 cards, icon + label): Quick Debate · Create Debate · Watch Live · Debate a Bot · Invite a Friend · Tournaments (locked, <ComingSoonRibbon>)

3-up preview cards row: "Continue Debate" (if mid-debate) · "Topic of the Day" · "Review: vs [opponent]"

Recommended Match card: opponent avatar/name/rating, "Similar Skill" tag, "Challenge" primary button

Recent Debates table: Topic · Participants (avatars + <TeamTag>) · Result (colored pill) · Rating Δ · Votes · "Review" button · Date

Right column (mirrors Chess.com's right rail):

Rating grid (2×2, like Chess.com's Bullet/Rapid/Blitz/Puzzle cards): Overall Rating · Win Rate · Best Category · Current Streak, each with a mini sparkline

Daily Topic card (equivalent of Daily Puzzle) — today's featured debate prompt, "Join" CTA

Debately Pro upsell card

4.5 Debate (split entry point)

Two large side-by-side cards: Quick Debate (bolt icon, "Jump into a topic that matches your interests") and Create Debate (plus icon, "Set the rules yourself"). Selecting either routes into its respective flow below.

Quick Debate flow: swipeable/scrollable topic cards (image + topic title + category tag + live participant count), tap to queue → matchmaking spinner (shows opponent rating range) → routes to Countdown (4.7).

Create Debate flow — settings form, grouped in cards:

Topic (text input or pick from library)

Format: 1v1 / Team (2v2) toggle — team mode reveals participant-slot pickers labeled A1/A2 vs B1/B2

Timing: total debate length, per-turn speaking time, warning threshold (default 10s)

Type: Structured / Freestyle / Rebuttal-only (segmented control)

Visibility: Private / Live (public) toggle — Live reveals a "allow spectator comments" sub-toggle

Invite panel: search + invite by username/link, shows pending invite chips

Primary CTA: "Create Debate"

4.6 Watch Live

Grid/list of live debates (mirrors Chess.com's Watch streamer list): thumbnail with live video/avatar tiles preview, topic title, participant names + <TeamTag>s, viewer count, <LiveBadge>. Filter row: category, format, sort by viewers. Clicking enters spectator mode: same stage layout as the Debate Room (4.8) but mic controls hidden, comment rail always visible.

4.7 Countdown (3-2-1)

Full-screen overlay, bg-canvas at 92% opacity over the forming stage. Center: huge (120px, Display style, tabular-nums) countdown 3 → 2 → 1 → "BEGIN", each number scales in and fades, subtle haptic-style pulse on each tick. Participant avatars fade/scale into position behind the overlay as it counts down, so the stage is fully revealed the instant it hits zero.

4.8 Debate Room (core screen — back button top-left, no sidebar)

Header bar: topic title, format badge (1v1 / 2v2), <LiveBadge> if applicable, overall debate timer, share/report icons.

Stage — 1v1 layout: two large panels left/right, each showing participant avatar/video tile, name, <TeamTag> (A / B), and a <TimerRing> around the active speaker's avatar. Center divider shows a small "VS" mark and total score. Inactive speaker's panel is dimmed to 60% opacity; active speaker's panel has a glowing team-a/team-b colored border.

Stage — Team layout (A1/A2 vs B1/B2): two columns, each column header shows TEAM A / TEAM B chip + running team score. Each column stacks its participants' compact tiles (smaller avatar + <TimerRing> + <TeamTag>). Active speaker's tile expands slightly and gets the glow border; others stay compact.

Mic-timer mechanic (applies to any layout):

Ring + numeric countdown, default primary-300/team-b stroke depending on side.

At 10s remaining: stroke → danger, begins pulsing, numeric text begins scaling up (16px at 10s → 40px at 0s, linear).

At 0s: mic icon flips to muted/red, a toast slides in — "Your turn, B1" — and the <TimerRing> glow transfers to the next designated speaker with a 250ms crossfade.

This state change must never rely on color alone — the mic icon itself changes shape (open → slashed) simultaneously.

Live transcript panel (below stage or right rail on wide screens): scrolling feed, each line prefixed with the speaker's <TeamTag> in team color, timestamp in text-muted. Auto-scrolls unless user has scrolled up manually (show a "Jump to live" pill in that case).

AI verdict inline card: after each timed section ends, an "AI Analysis — Round N" card animates into the transcript feed (collapsed by default, expandable). Expanded, it lists flagged statements with <VerdictBadge>s (Fact / False / Fallacy) and one-line reasoning per flag.

Comments rail (live/public debates only): right-side collapsible panel, spectator messages + reactions, moderated, matches the transcript panel's visual weight but stays visually secondary (smaller text, text-secondary).

4.9 Voting Screen

Shown when the debate's speaking time ends and a voting window opens. Full-width card, H2 "Cast Your Vote," two large vote buttons (Team A purple / Team B amber) each showing a live-filling horizontal bar as votes come in, countdown ring for the voting window, "You voted for Team A" confirmation state once cast.

4.10 Full Verdict & Summary Screen

The payoff screen — this is where the design should feel most premium/theatrical:

Hero band: winner's name/team large and centered, soft glow in the winner's team color, confetti-style particle animation on entry (one-time, respects reduced-motion)

Rating change block: both/all participants' avatars with ▲ +14 / ▼ −11 style <RatingChip> deltas animating in (count-up animation)

Fallacy & Fact Report: condensed list of every <VerdictBadge> flagged during the debate, grouped by participant

Key Moments: 2–3 AI-selected transcript excerpts with the strongest points, quoted with speaker tag

Actions row: Share Result · Rematch · Invite Rematch Opponent · Back to Home

This debate is now filed into Recent Debates / Game History automatically.

4.11 Profile

Mirrors Chess.com's profile exactly: cover strip + avatar (left), name + flag + status line, "Add Friend"/"Follow" + share icon buttons, tab row (Overview · Debates · Stats · Friends · Badges · Clubs). Overview shows the same rating grid as Home's right rail, plus Recent Debates list and a Badges strip.

4.12 Search

Global overlay/screen, tabs: Topics · People · Live Debates. Each result row styled consistently with list rows elsewhere (avatar/thumbnail + title + meta + action button).

4.13 Settings

Mirrors Chess.com's settings layout precisely: left category list (Profile · Account · Notifications · Debate Preferences · Appearance · Privacy & Safety · Membership · Accessibility), right-side detail panel. "Debate Preferences" is Debately-specific: mic auto-mute sensitivity, default warning threshold, transcript language, AI verdict strictness (Lenient/Standard/Strict), auto-join voting reminders.

5. GAMIFICATION / RATING SYSTEM

Single Overall Debate Rating for MVP (reserve the 2×2 grid layout in Section 4.4 for future category splits — Quick Fire / Structured / Ranked — so the UI doesn't need rework later).

Elo-style update: newRating = oldRating + K × (actualScore − expectedScore), expectedScore from standard logistic curve on rating difference, K = 32 for a participant's first 30 debates, then K = 16.

Win = actualScore 1, Loss = 0, Draw/no-majority-vote = 0.5.

Always display the delta with direction + color per rule #7.

Badges/Awards: streaks, "Fact Checker" (few fallacies flagged against them), "Crowd Favorite" (high vote share), etc. — grid on Profile, same visual treatment as Chess.com's Awards tab.

6. MOTION TOKENS

Token Duration Easing Use motion-micro 150ms ease-out Hover, toggle, icon state change motion-standard 250ms ease-in-out Card expand, tab switch, speaker handoff motion-page 400ms ease-in-out Route/page transitions motion-reveal 600ms spring(0.4,0.8) Countdown ticks, verdict/winner reveal

All animations must respect prefers-reduced-motion (fall back to opacity-only crossfades).

7. RESPONSIVE BREAKPOINTS

Breakpoint Width Nav Mobile <768px Bottom nav + floating Quick Debate pill Tablet 768–1199px Collapsible sidebar (icon-only, expands on tap) Desktop ≥1200px Full persistent sidebar (240px)

Debate Room team layout stacks vertically (Team A top, Team B bottom) below 768px; transcript and comments become swipeable tabs instead of side-by-side panels.

8. FEATURE PHASING (build anticipation intentionally)

MVP (build now): Sign up/in, onboarding, Home, Quick Debate, Create Debate (1v1 + 2v2), Watch Live, Countdown, Debate Room with mic-timer + transcript + inline AI verdict, Voting, Full Verdict screen, Profile, Search, Settings, Recent Debates history.

Visible but locked (<ComingSoonRibbon>): Tournaments/Seasons, Squad Debates (3v3+), AI Debate Coach (practice mode with live coaching), Clubs, Debately Pro (cosmetic themes, ad removal, deeper stats).

9. CONTENT VOICE

Confident, a little dramatic at the moment of verdict, otherwise crisp and utilitarian everywhere else (matches Chess.com's own tonal split between "no ads, just chess" bluntness and "Master Chess Through Spaced Repetition" flourish). Example topic titles: "Should social media have an age limit?", "Is remote work better for productivity?" — real-sounding, debatable, not joke placeholders.

10. HANDOFF CHECKLIST FOR LOVABLE

[ ] Tokens implemented as CSS variables / Tailwind theme extension, nothing hardcoded

[ ] Single shared component library per Section 3

[ ] Sidebar (desktop) + bottom nav (mobile) built as layout shells wrapping routed pages

[ ] Back button enforced on every non-nav'd route

[ ] Team A/B color mapping wired as a single source of truth (context or constant), never re-declared per screen

[ ] <TimerRing> urgency behavior (color + scale + mute) implemented as one reusable hook/component, reused in both 1v1 and team layouts

[ ] Locked features rendered with <ComingSoonRibbon>, not omitted

[ ] Reduced-motion fallback verified

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c018338b-a82f-4061-905a-0ab8556893d5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
#   d e b a t e l y  
 