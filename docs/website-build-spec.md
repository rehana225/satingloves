Build the complete Satin Gloves marketing website described in this master document. Treat this document as the source of truth for strategy, copy, hierarchy, design, routes, lead capture, SEO, AEO, GEO, accessibility, and acceptance criteria. Do not invent copy, prices, statistics, testimonials, outcomes, certifications, booking links, tracking IDs, or student photos.

Use the existing repository framework if one already exists. If starting fresh, use Astro with static output, TypeScript, and plain CSS custom properties or Tailwind if already configured. Host on Netlify from GitHub. No backend, database, login, or custom form handling beyond the approved Google Form embed or Netlify Forms option in this document.

Build these routes: /, /pathways/ai-workforce-readiness, /pathways/entrepreneurship-financial-literacy, /partner, and /partner/thank-you if the form flow supports a thank-you page.

StoryBrand frame: the school or workforce leader is the buyer hero, the student is the transformation hero, and Satin Gloves is the guide. The pain point is that AI is underutilized and not fully understood in high schools, students seek quick fixes, and schools need a solution that teaches students to understand and maximize AI so it opens doors rather than becoming something that gets them punished. The villain is the Shortcut Trap: unguided AI use that lets a student outsource the answer and skip the understanding. Core line: You can outsource the work. Do not outsource your understanding.

Financial literacy and entrepreneurship are huge core pillars. AI and workforce language strengthens how students practice those pillars and must not bury or replace them. Entrepreneurship education and financial readiness for employment and adulthood are distinct entry points. Never conflate them.

Match the approved mockup direction exactly in structure, hierarchy, and copy. Cream background, deep teal, gold, and purple. Elegant serif headlines, clean sans-serif body text, white cards on cream, generous spacing, mobile and web responsive. No prices. No em dashes in public copy.

The most important hierarchy rule: on each pathway card and pathway page, the focus title is large and first, and the warm or pain line is second. Pathway 1 reads "AI and Workforce Readiness" before "Help your students use AI to open doors, not take shortcuts." Pathway 2 reads "Entrepreneurship and Financial Literacy" before "Cultivating young minds. Multiplying what is possible." so the topic is clear immediately without extra reading.

Use the supplied Satin Gloves logo in the header and footer and the supplied founder photo of Rehana Mohamed in the founder or guide section and on the partner page, following the Assets section exactly. Preserve her exact features, skin tone, hairstyle, and proportions. Do not reshape, beautify, slim, smooth, age, or otherwise alter her appearance. Cropping for layout is allowed. Appearance editing is not.

Lead capture is form first, calendar second. The /partner page contains the interest form specified below, using the embedded Google Form if supplied or Netlify Forms if a native form is chosen. After submit, the thank-you state offers an optional embedded calendar using only the exact booking link Rehana supplies. Also add a secondary ready-buyer calendar link on /partner. Do not invent a booking link. If no booking link is supplied yet, build the calendar section with a clearly marked configuration variable and hide it in production until the link is added.

Optimize for mobile, web, SEO, AEO, and GEO exactly as specified below, including metadata, FAQ sections, structured data that matches visible verified content, sitemap, robots.txt, llms.txt, accessibility, and Core Web Vitals targets.

Work on a branch named feature/pathway-homepage. Open a pull request with a Netlify deploy preview. Do not merge to production or point the live domain until Rehana approves the exact preview.

Assets: logo and founder photo
Rehana will upload these two files. Use these exact repository paths so the build does not break when files are replaced.

Asset	Upload path in repo	Requirements
Satin Gloves logo	public/images/satin-gloves-logo.png	Transparent PNG preferred, at least 1000px on the longest side. Official purple and gold crest. Do not recolor, stretch, or add effects.
Founder photo of Rehana Mohamed	public/images/rehana-mohamed-founder.jpg	High-resolution JPG or WebP, at least 1600px on the longest side, portrait or three-quarter crop preferred. A small profile thumbnail is not enough for the hero or founder section.
Social share image	public/images/og-satin-gloves.jpg	1200 x 630px. Can be generated from the logo, cream background, and headline text if no approved share image is supplied.
Logo placement:

Header: logo at left, height about 48px desktop and 40px mobile, linked to /, alt text "Satin Gloves".
Footer: logo or wordmark with signature line.
Favicon: generate from the logo mark if a square crop works cleanly. Do not distort the crest.
Founder photo placement:

Homepage guide section after the pillars or before the closing call to action. Eyebrow: "Meet your guide". Headline: "Rehana Mohamed". Body copy must be approved by Rehana before publishing. Until approved bio copy is supplied, use only this factual line: "Rehana Mohamed is an educator and speaker who helps young people build economic capability through execution." Do not invent credentials, titles, or outcomes.
Partner page: smaller founder photo beside the form intro so the visitor knows who they are starting a conversation with.
Pathway pages: optional small founder photo in the closing call to action. Do not repeat the same large photo on every page.
Alt text: "Rehana Mohamed, founder of Satin Gloves".
Image treatment: rounded corners matching card radius, soft shadow, object-fit cover, focal point on her face. Preserve exact features, skin tone, hairstyle, and proportions. No beautifying, slimming, smoothing, reshaping, or aging filters. Layout cropping only.
Performance: serve responsive sizes with srcset, WebP or AVIF versions generated at build time, width and height attributes to prevent layout shift, lazy load below the fold.
If the logo or founder photo has not been uploaded yet, build the layout with the correct aspect-ratio slots and configuration paths, but do not publish placeholder boxes, stock photos, AI-generated people, or invented logos to production. Flag missing assets in the pull request description.

Routes
Route	Page
/	Homepage
/pathways/ai-workforce-readiness	Pathway 1: AI and Workforce Readiness
/pathways/entrepreneurship-financial-literacy	Pathway 2: Entrepreneurship and Financial Literacy
/partner	Partnership inquiry page with Google Form embed or link
Repository structure if starting fresh
src/
  components/
    Header.astro
    Footer.astro
    Hero.astro
    SignatureBand.astro
    PathwayCard.astro
    PainSection.astro
    PillarGrid.astro
    ExecutionLoop.astro
    PlanSteps.astro
    Outcomes.astro
    CallToAction.astro
  layouts/
    BaseLayout.astro
  pages/
    index.astro
    partner.astro
    pathways/
      ai-workforce-readiness.astro
      entrepreneurship-financial-literacy.astro
  styles/
    global.css
public/
  favicon.svg
  images/
    og-satin-gloves.jpg
If the repo is React, Vite, or Next.js, keep that framework and create equivalent components and routes. Do not migrate frameworks just for this build.

Design tokens
:root {
  --cream: #F4F1E9;
  --card: #FFFDF8;
  --teal: #14524B;
  --teal-dark: #173F3A;
  --purple: #4B2A6B;
  --gold: #8A6D1F;
  --gold-bright: #C9A227;
  --border: #E3D9C6;
  --muted: #4B5B57;
  --radius-card: 20px;
  --radius-pill: 999px;
  --shadow-card: 0 10px 28px rgba(23, 63, 58, 0.10);
  --max-width: 1180px;
}
Fonts: Fraunces or Georgia for headlines, Inter or system sans for body. Load web fonts with font-display: swap and keep Georgia and system fallbacks.

Type scale:

Hero headline: clamp(2.6rem, 6vw, 4.8rem), line-height 1.05
Page title: clamp(2.4rem, 5vw, 4rem), line-height 1.08
Section headline: clamp(1.9rem, 4vw, 3rem), line-height 1.15
Pathway title: clamp(1.7rem, 3vw, 2.2rem), line-height 1.12
Warm or pain line under a pathway title: clamp(1.15rem, 2vw, 1.45rem), italic serif
Body: 1rem to 1.125rem, line-height 1.6
Eyebrow: 0.72rem, uppercase, letter-spacing 0.16em, weight 700, gold
Layout:

Page background cream everywhere. White cards on cream.
Content max width 1180px, side padding 24px desktop, 16px mobile.
Section vertical padding 72px desktop, 48px mobile.
Two-column grids collapse to one column under 760px.
No horizontal scrolling on mobile. Test at 390px width.
Shared components
Header
Left: Satin Gloves wordmark. Use the approved logo file when supplied. Until then, text wordmark only, no invented logo. Nav links: Home, Pathway 1, Pathway 2, Partner. Right button: Start a Partnership Conversation, links to /partner. Active page state: teal underline or pill. Mobile: simple stacked or hamburger menu with the same links and button.

Eyebrow
Small uppercase gold label above a headline. Examples: "For schools and workforce partners", "Pathway 1", "Pathway 2", "Choose your focus".

Buttons
Primary: teal background, cream text, pill radius, padding 14px 22px, weight 700. Purple primary: same shape, purple background. Use on Pathway 2. Secondary: transparent or white background, teal border and text, pill radius. Every button needs a visible focus state and at least 44px touch height.

Footer
Satin Gloves wordmark, nav links, signature line, and transformation line. Signature: Cultivating young minds, unlocking their potential, and multiplying the possibilities of their futures. Transformation: Potential → Proof → Capability → Agency

Homepage: /
Section 1: Hero
Eyebrow: For schools and workforce partners Headline: Help your students use AI to open doors, not take shortcuts. Subheadline: Satin Gloves cultivates young minds through entrepreneurship education, financial literacy, and workforce readiness, with AI taught as a supervised tool. Students learn to think, decide, test ideas in the real world, and bring back proof of what they can do. Primary button: Start a Partnership Conversation → /partner Secondary button: Choose Your Focus → scrolls to #pathways Visual panel: Shortcut Trap vs Open Doors comparison made with CSS or SVG. Include Potential → Proof → Capability → Agency.

Section 2: Signature band
Teal band, cream text, centered. Headline: Cultivating young minds. Multiplying what is possible. Italic line: Cultivating young minds, unlocking their potential, and multiplying the possibilities of their futures.

Section 3: Choose your focus, id pathways
Eyebrow: For schools and workforce partners Headline: Choose your focus. Intro: Both pathways serve schools and workforce partners. The focus is named first, so there is no guessing.

Pathway card hierarchy, in this exact order:

Small pathway label
Large focus title
Warm or pain line in italic serif
Body copy
Chips
Button
Card 1, teal top border:

Label: Pathway 1
Title: AI and Workforce Readiness
Line: Help your students use AI to open doors, not take shortcuts.
Body: Teach students to understand and maximize AI with guardrails, so the tool builds judgment and workforce capability instead of becoming something they get punished for using.
Chips: Supervised AI, Judgment, Real-world proof
Button: Explore Pathway 1 → /pathways/ai-workforce-readiness
Card 2, purple top border:

Label: Pathway 2
Title: Entrepreneurship and Financial Literacy
Line: Cultivating young minds. Multiplying what is possible.
Body: Give students real practice creating value and understanding money, from shaping an idea and pricing an offer to reading a paycheck and making adult financial decisions.
Chips: Create value, Understand money, Paycheck readiness
Button: Explore Pathway 2 → /pathways/entrepreneurship-financial-literacy
Section 4: The Shortcut Trap
Eyebrow: The problem Headline: AI is already in students hands. Guidance has not caught up. Body points:

AI is underutilized and not fully understood in many high schools.
Students reach for quick fixes and quick answers.
Schools are left policing or punishing a tool students will meet in work and business.
Students can generate an answer without learning to judge whether it is right. Key line: You can outsource the work. Do not outsource your understanding. Clarifier: The villain is unguided use. Not AI. Not students. Not teachers.
Section 5: Core pillars
Headline: Built on capability, not shortcuts. Four cards:

Entrepreneurship education: See opportunity, shape an idea, understand a customer, price an offer, test it, learn from feedback.
Financial literacy and capability: Paychecks, taxes, benefits, spending, saving, and decisions that come with earning and managing income.
Career and workforce readiness: Judgment, confidence, communication, and follow-through to enter work and participate in the economy.
Youth leadership through applied learning: Make decisions, solve problems, and take responsibility for an outcome. Note under grid: AI runs across each pillar as a supervised tool. The student still decides, validates, and brings back proof.
Section 6: How it works
Headline: A clear plan for your school or workforce program. Step 1: See the gap. Identify where students take shortcuts, where AI is underused, and where financial and entrepreneurial capability needs practice. Step 2: Practice with guardrails. Students use AI to brainstorm, research, draft, organize, and compare options while they make decisions and validate with real people. Step 3: Prove and present. Students bring back evidence of what they built, tested, learned, and would do next. Execution Loop strip: Learn → Practice → Apply → Feedback → Try Again

Section 7: Outcomes
Headline: Proof you can report. Cards or checklist: ideas validated, offers created and presented, execution attempts completed, pricing decisions explained, paycheck and money decisions understood, evidence presented with reflection. Do not add numbers, percentages, or income promises.

Section 8: Meet your guide
Two-column layout: founder photo left, copy right on desktop. Stacked on mobile with photo first. Photo: public/images/rehana-mohamed-founder.jpg, alt text "Rehana Mohamed, founder of Satin Gloves". Eyebrow: Meet your guide Headline: Rehana Mohamed Body until approved bio copy is supplied: Rehana Mohamed is an educator and speaker who helps young people build economic capability through execution. Signature line: Cultivating young minds, unlocking their potential, and multiplying the possibilities of their futures. Button: Start a Partnership Conversation → /partner Do not invent credentials, titles, school names, or outcomes in this section. Replace the body copy only with Rehana-approved bio text.

Section 9: Closing call to action
Headline: Invest in young minds today. Multiply their opportunities tomorrow. Body: Partner with Satin Gloves to bring practical, confidence-building economic experiences to the students you serve. Button: Start a Partnership Conversation → /partner

Pathway 1 page: /pathways/ai-workforce-readiness
Hero
Eyebrow: Pathway 1 · For schools and workforce partners Title, large and first: AI and Workforce Readiness Line, second: Help your students use AI to open doors, not take shortcuts. Subheadline: AI is already in students hands, but it is underutilized and not fully understood in many high schools. Satin Gloves teaches students to understand and maximize AI with guardrails, so it opens doors instead of becoming something they get punished for using. Buttons: Start a Partnership Conversation → /partner; See Pathway 2 → /pathways/entrepreneurship-financial-literacy

Problem section
Headline: The Shortcut Trap Points: quick fixes, policing and punishment, answers without judgment, preparation to enter work without capability to participate in the economy. Key line: You can outsource the work. Do not outsource your understanding.

What students learn and do
Table or cards with four columns: Execution Loop stage, Permitted AI use, Student decision, Proof artifact. Rows:

Learn: AI researches and explains options. Student chooses what to investigate. Proof: research notes with sources and questions.
Practice: AI brainstorms and drafts. Student selects and revises. Proof: draft with student decisions marked.
Apply: AI organizes and compares. Student validates with a real person or customer. Proof: validation notes and feedback.
Feedback: AI summarizes patterns. Student interprets what the feedback means. Proof: reflection and next decision.
Try Again: AI helps plan the next attempt. Student owns the revised offer or action. Proof: improved version and evidence of change.
Guardrails section
Headline: Guardrails schools can stand behind. Cards: supervised use, educator controls, student data and privacy, school AI policy alignment, assessment of AI-assisted work, showing thinking not just output. Present these as design principles. Do not claim certifications or compliance approvals that have not been verified.

Partnership plan
See the gap. Practice with guardrails. Prove and present. Optional ladder strip: Discover → Learn → Experience → Launch.

Outcomes and closing
Outcomes: decisions defended, ideas validated, offers presented, execution attempts, evidence portfolios. Closing headline: Teach the tool. Build the judgment. Button: Start a Partnership Conversation → /partner Cross-link card to Pathway 2 with its large title and warm line.

Pathway 2 page: /pathways/entrepreneurship-financial-literacy
Hero
Eyebrow: Pathway 2 · For schools and workforce partners Title, large and first: Entrepreneurship and Financial Literacy Line, second: Cultivating young minds. Multiplying what is possible. Subheadline: Give students real practice creating value and understanding money, from shaping an idea and pricing an offer to reading a paycheck and making adult financial decisions. Signature line: Cultivating young minds, unlocking their potential, and multiplying the possibilities of their futures. Buttons: Start a Partnership Conversation → /partner; See Pathway 1 → /pathways/ai-workforce-readiness

Problem section
Headline: Economic education is not economic participation. Points: exposure without execution, potential is not proof, instructions can become a ceiling, confidence should come from evidence.

Two distinct entry points
Intro: A school may need one entry point without the other, or sequence both. They are related pillars, not the same program.

Card A: Entrepreneurship education Students see opportunity, shape an idea, understand a customer, price an offer, test it in the real world, receive feedback, and reflect. Sequence chips: Idea, Validation, Pricing, Offer, First Sale, Reflection. Do not promise income or a sale.

Card B: Financial readiness for employment and adulthood Students learn paycheck literacy, gross vs net pay, taxes and deductions, benefits, spending and saving decisions, and employment choices.

How AI fits
Headline: AI supports the pillars. It does not replace them. Body: Students may use AI to brainstorm, research, draft, organize, and compare options. The student still decides, validates with real people, understands the money, and brings back proof.

Execution Loop and partnership plan
Learn → Practice → Apply → Feedback → Try Again. See the gap. Practice with guardrails. Prove and present.

Outcomes and closing
Outcomes: offers created and presented, customer validation attempts, pricing decisions explained, paycheck decisions understood, evidence and reflection. Closing headline: Invest in young minds today. Multiply their opportunities tomorrow. Button: Start a Partnership Conversation → /partner Cross-link card to Pathway 1 with its large title and pain line.

Partner page and lead capture: /partner
Recommended flow: interest form first, optional calendar second. A direct calendar alone gives Rehana a booking with no context and invites unqualified bookings. A form alone adds friction for a ready buyer. Use both in sequence.

Eyebrow: For schools and workforce partners Headline: Start a partnership conversation. Body: Tell us about your students, your focus, and your timing. Choose Pathway 1, Pathway 2, or both.

Step 1, interest form fields:

First and last name, required
Work email, required
School, district, or organization, required
Role or title, required
State, required
Pathway interest, required: Pathway 1 AI and Workforce Readiness, Pathway 2 Entrepreneurship and Financial Literacy, Both pathways, Not sure yet
Student grades or ages served
Approximate number of students
Desired timing: this semester, next semester, next school year, exploring
Funding source if known: district funds, grant, Perkins or CTE funds, sponsorship, not sure yet
What outcome matters most for your students, short text
How did you hear about Satin Gloves, optional
Consent checkbox for follow-up email, required if marketing follow-up will be sent
Implementation options in order of preference:

Embed the existing Satin Gloves partnership Google Form if it contains these fields, or update that form to match. Responses go to the linked Google Sheet for follow-up.
If a native form is preferred, use Netlify Forms with spam honeypot and reCAPTCHA, email notification to Rehana, and export or webhook to the tracking sheet or CRM. No custom backend or database.
Keep a plain email fallback only if Rehana approves the exact address for public display.
Pathway preselection: homepage and pathway buttons link to /partner?pathway=ai-workforce-readiness or /partner?pathway=entrepreneurship-financial-literacy. If the form tool supports prefilled fields, preselect the matching pathway. If not, show a small banner on the partner page naming the selected pathway and keep the pathway question required.

Step 2, thank-you and calendar: After submit, send the visitor to /partner/thank-you or show an on-page success state that says what happens next and the expected response window only if Rehana approves that promise. On the thank-you state, offer an optional embedded calendar: "Want to talk it through? Book a partnership fit call." Embed Calendly or the approved booking tool only with the exact public booking link Rehana supplies. Do not invent a booking link. Pass name, email, organization, and pathway as prefill parameters if the booking tool supports them. Also place a secondary text link on /partner for ready buyers: "Already know you want to talk? Book a fit call." This opens the same calendar without replacing the form as the primary call to action.

Tracking: fire one conversion event on successful form submit and a separate event on calendar booking completion if the booking tool supports it. Capture UTM source, medium, campaign, landing page, and pathway in hidden fields where the form tool allows. Do not hard-code analytics IDs. Use environment variables supplied by Rehana.

Mobile, web, SEO, AEO, and GEO
Mobile and web:

Responsive layout is required, not optional. Desktop two-column pathway cards, tablet two columns if space allows, mobile one column under 760px.
Test at 390px, 768px, 1024px, and 1440px. No horizontal overflow, no clipped buttons, tap targets at least 44px.
Sticky mobile call to action is optional. If used, it must not cover form fields or footer links.
Optimize images to WebP or AVIF with width and height attributes, lazy load below-the-fold images, preload only the hero font or image if needed.
Target Core Web Vitals: LCP under 2.5 seconds, CLS under 0.1, INP under 200ms on mid-tier mobile.
SEO, search engine optimization:

Homepage title: Satin Gloves | AI, Entrepreneurship, and Financial Literacy for Students
Homepage description: Satin Gloves partners with schools and workforce organizations to help students use AI with judgment, create value through entrepreneurship, and understand money through financial literacy.
Pathway 1 title: AI and Workforce Readiness | Satin Gloves
Pathway 1 description: Help students use AI to open doors, not take shortcuts, with supervised AI, judgment, real-world validation, and reportable proof for schools and workforce partners.
Pathway 2 title: Entrepreneurship and Financial Literacy | Satin Gloves
Pathway 2 description: Entrepreneurship education and financial literacy for schools and workforce partners, helping students create value, understand money, and multiply what is possible.
One h1 per page, descriptive h2 and h3 headings, clean URLs, canonical URLs, Open Graph and Twitter cards, XML sitemap, robots.txt, descriptive alt text, internal links between homepage, both pathways, and partner page.
Add state or service-area pages later only with verified local content. Do not create thin location pages.
AEO, answer engine optimization: Add a visible FAQ section to the homepage and each pathway page with direct, quotable answers. Use the exact questions a school or workforce leader would ask. Homepage FAQ examples:

What is Satin Gloves? Satin Gloves partners with schools and workforce organizations to develop youth economic capability through entrepreneurship education, financial literacy, workforce readiness, and supervised use of AI.
Who is Satin Gloves for? Schools, districts, CTE programs, youth workforce organizations, workforce boards, intermediaries, and employer or economic mobility partners serving students ages 14 to 18.
What are the two Satin Gloves pathways? Pathway 1 is AI and Workforce Readiness. Pathway 2 is Entrepreneurship and Financial Literacy. Both serve schools and workforce partners.
How does Satin Gloves teach students to use AI? AI helps students brainstorm, research, draft, organize, and compare options. The student decides, validates with real people, and presents evidence. Pathway FAQ examples:
How is AI supervised in Pathway 1?
What proof do students produce?
Are entrepreneurship education and financial readiness the same program? No. They are distinct entry points. A school may choose one or sequence both.
What does financial readiness cover? Paycheck literacy, gross vs net pay, taxes and deductions, benefits, and money decisions for employment and adulthood. Keep answers short, factual, and consistent with page copy. Do not add prices, statistics, or outcomes that are not verified.
GEO, generative engine optimization:

Make the entity unmistakable: consistent name Satin Gloves, consistent pathway names, consistent audience, consistent signature line, and a clear founder or organization description approved by Rehana.
Add JSON-LD structured data: Organization, WebSite, WebPage, BreadcrumbList, and FAQPage where FAQ content is visible on the page. Add Service schema for each pathway only with accurate service descriptions and audience. Do not add ratings, reviews, prices, or offers that are not real and current.
Add sameAs links only to verified official profiles supplied by Rehana.
Publish an llms.txt file summarizing Satin Gloves, the two pathways, audience, core pillars, key pages, and partner link in plain language. Treat it as a helpful summary, not a ranking guarantee.
Use answer-first paragraphs under key headings, definition sentences, comparison tables, and named frameworks: Execution Loop, Potential to Proof to Capability to Agency, and the Shortcut Trap.
Keep terminology consistent across the site, speaker kit, social profiles, and media answers so search and AI systems connect the same entity and offers.
Earn citations through useful resources, district-facing guides, talks, and media quotes. Do not stuff keywords or publish AI-generated filler pages.
Structured data and metadata must match visible page content. If a claim is not on the page and verified, it does not go in schema.

Accessibility
Semantic landmarks: header, nav, main, section with aria-labelledby, footer. One h1 per page. Pathway focus title is the h1 on pathway pages. Color contrast at least WCAG AA for body text and buttons. Visible keyboard focus on links and buttons. Skip to content link. Buttons that navigate are links styled as buttons.

GitHub and Netlify workflow
Create or open the Satin Gloves website repository in GitHub.
Create a branch named feature/pathway-homepage.
Add this specification to the repo as docs/website-build-spec.md.
Build the three pages and partner page on that branch.
Open a pull request and use the Netlify deploy preview to review desktop and mobile.
Rehana approves the exact preview before merge.
Merge to main. Netlify deploys main to production.
Do not point the live domain until Rehana gives explicit go on the exact production version.
Netlify settings if Astro: build command npm run build, publish directory dist. If React/Vite: build command npm run build, publish directory dist. If Next.js: use the Netlify Next.js runtime and default settings. Add redirects only for old URLs that are verified. Do not invent redirect targets.

Analytics: add GA4, Google Tag Manager, Meta Pixel, or LinkedIn Insight Tag only through environment variables supplied by Rehana. Do not hard-code tracking IDs from memory or guess them.

Acceptance checklist
Homepage hero names AI, entrepreneurship, financial literacy, and workforce readiness in the first screen.
Signature band uses the warm line exactly.
Pathway cards name focus large and first, warm or pain line second.
Both pathways clearly serve schools and workforce partners.
Pathway 2 is immediately identifiable as entrepreneurship and financial literacy without reading body copy.
Entrepreneurship education and financial readiness remain distinct entry points.
No prices, em dashes, invented stats, testimonials, certifications, or income promises.
Official logo appears in header and footer from public/images/satin-gloves-logo.png, undistorted, with correct alt text.
Founder photo appears in the homepage guide section and partner page from public/images/rehana-mohamed-founder.jpg, high resolution, appearance unaltered, with correct alt text.
All buttons link correctly. Partner buttons go to /partner.
Mobile at 390px has no horizontal overflow and pathway cards stack.
SEO titles, descriptions, canonicals, sitemap, robots.txt, and Open Graph tags are present on every page.
AEO FAQ sections are visible on homepage and pathway pages with direct factual answers.
GEO structured data matches visible content, and llms.txt summarizes the entity and pathways accurately.
Partner form captures pathway interest, organization, role, state, timing, and outcome, with spam protection and a thank-you state.
Optional calendar appears after form submit and as a secondary ready-buyer link, using only the exact booking link Rehana supplies.
Keyboard navigation and focus states work.
Netlify preview is reviewed and approved before production merge or domain change.
---

## Changes Rehana made after this brief

Dec 27, 2026, after reviewing the first preview. These replace the matching lines above.

- Colors: no green or teal anywhere. Purple and gold on cream only.
- Pathway cards: the colored outline goes around the full block, not only the top edge. Pathway 1 is gold, Pathway 2 is purple.
- Ages: 14 to 18 across the site. The privacy page adds "*Through age 21 for workforce development programs."
- Pathways are never numbered in public copy. Use "AI and Workforce Readiness Pathway" and "Entrepreneurship and Financial Literacy Pathway".
- No single accent line on the side of a box. Boxes get a full solid outline.
- Each pathway page has a slot for a photo of Rehana teaching. Empty slots show in previews only.
