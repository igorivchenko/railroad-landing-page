# Refactor Landing Page into Small Reusable Components

## Goals

- Split the large `App.tsx` into small reusable components.
- Keep the UI and functionality **100% identical**.
- Do **NOT** redesign anything.
- Do **NOT** change animations.
- Do **NOT** change styles.
- Do **NOT** change spacing.
- Do **NOT** change colors.
- Only improve the project architecture.

---

## Target Folder Structure

```text
src/
│
├── app/
│   └── App.tsx
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Navigation.tsx
│   ├── hero/
│   │   ├── Hero.tsx
│   │   ├── HeroHeading.tsx
│   │   ├── HeroDescription.tsx
│   │   └── EmailCTA.tsx
│   ├── concept/
│   │   ├── ConceptSection.tsx
│   │   ├── FeatureCard.tsx
│   │   └── Partners.tsx
│   ├── experiences/
│   │   ├── ExperiencesSection.tsx
│   │   └── ExperienceCard.tsx
│   ├── testimonials/
│   │   ├── TestimonialsSection.tsx
│   │   ├── TestimonialCard.tsx
│   │   ├── StatsGrid.tsx
│   │   └── StatCard.tsx
│   ├── contact/
│   │   ├── ContactSection.tsx
│   │   ├── ConsultationForm.tsx
│   │   ├── ContactCard.tsx
│   │   └── ContactInfo.tsx
│   ├── common/
│   │   ├── SectionTitle.tsx
│   │   ├── SectionSubtitle.tsx
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── IconBox.tsx
│   │   └── AnimatedContainer.tsx
│   └── background/
│       └── ScrollCanvasBackground.tsx
│
├── data/
├── hooks/
├── types/
└── assets/
```

## App.tsx

After refactoring, App.tsx should only compose the page:

```tsx
<>
  <ScrollCanvasBackground />
  <Header />
  <Hero />
  <ConceptSection />
  <ExperiencesSection />
  <TestimonialsSection />
  <ContactSection />
  <Footer />
</>
```

## Requirements

1.  Extract every major section into its own component.
2.  Convert repeated cards into reusable components:
    - FeatureCard
    - ExperienceCard
    - TestimonialCard
    - StatCard
    - ContactCard
3.  Move static content into `data/` files and render using `.map()`.
4.  Move both forms into:
    - `EmailCTA.tsx`
    - `ConsultationForm.tsx`
5.  Move form state into:
    - `useEmailForm`
    - `useConsultationForm`
6.  Create reusable UI:
    - SectionTitle
    - SectionSubtitle
    - Button
    - Card
    - IconBox
    - AnimatedContainer
7.  Create interfaces for:
    - Feature
    - Experience
    - Testimonial
    - Stat
8.  Keep all Framer Motion animations unchanged.
9.  Preserve responsive behavior, accessibility, spacing, Tailwind classes and visual appearance.
10. Components should ideally stay under 150 lines and have a single responsibility.

## Final Goal

The finished project should have a professional, scalable React architecture where `App.tsx` only
assembles the page and all logic, data and UI are cleanly separated.
