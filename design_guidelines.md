# Design Guidelines: Community Development Platform Landing Page

## Design Approach
**Reference-Based Approach** - Drawing inspiration from Airtable's clean interface design, Salesforce's professional trust signals, and Neighborly's community-focused aesthetics. The design should convey trustworthiness, empowerment, and accessibility for nonprofit leaders.

## Core Design Principles
- **Trusted Partner Aesthetic**: Warm, professional design that feels supportive rather than corporate
- **Community-Focused**: Visuals and messaging that celebrate grassroots leadership
- **Clear Value Communication**: Immediate understanding of platform benefits
- **Accessibility First**: Inclusive design for diverse community leaders

## Color Palette

### Primary Colors
- **Deep Teal**: 174 85% 25% (primary brand - trustworthy, stable)
- **Warm Teal**: 174 70% 45% (interactive elements, CTAs)
- **Light Teal**: 174 40% 85% (backgrounds, subtle accents)

### Supporting Colors
- **Warm White**: 45 15% 97% (main backgrounds)
- **Soft Gray**: 210 10% 95% (section backgrounds)
- **Charcoal**: 215 15% 20% (primary text)
- **Medium Gray**: 215 8% 55% (secondary text)

### Accent Colors (Minimal Use)
- **Warm Orange**: 25 85% 65% (success states, highlights)
- **Deep Blue**: 215 75% 35% (data/analytics elements)

## Typography
- **Primary Font**: Inter or Rubik (Google Fonts) - clean, friendly, highly readable
- **Headings**: 700 weight for main headlines, 600 for subheadings
- **Body Text**: 400 weight, generous line-height (1.6-1.7)
- **Button Text**: 600 weight for strong CTAs

## Layout System
**Tailwind Spacing Primitives**: Use consistent spacing units of 4, 6, 8, 12, 16, 24
- **Section Padding**: py-16 lg:py-24
- **Container Margins**: px-6 lg:px-8
- **Component Spacing**: space-y-8, gap-12
- **Text Spacing**: space-y-4 for content blocks

## Component Library

### Hero Section
- **Full-viewport height** with community imagery background
- **Gradient overlay** (dark teal to transparent) for text readability
- **Large, bold headlines** with subtle teal underline accents
- **Two-button CTA layout**: Primary (solid teal) + Secondary (outline white with blur backdrop)

### Feature Showcase
- **Card-based layout** with subtle shadows and rounded corners
- **Icon + Title + Description** format with generous whitespace
- **Hover states** with gentle lift animation (2px shadow increase)

### Trust Signals
- **Testimonial cards** with community leader photos and organization names
- **Logo grid** of partner organizations or case study locations
- **Statistics display** with large numbers and supporting context

### Navigation
- **Clean header** with logo left, menu center, CTA right
- **Sticky behavior** with subtle background blur on scroll
- **Mobile-first** hamburger menu with slide-down animation

## Images
- **Hero Background**: Large community meeting or neighborhood development scene
- **Feature Icons**: Simple line icons representing funding, mapping, compliance, and impact
- **Testimonial Photos**: Authentic community leader portraits
- **Case Study Images**: Before/after neighborhood photos or community gathering shots
- **Trust Signals**: Partner organization logos, certification badges

## Content Strategy
- **Maximum 4-5 sections**: Hero, Problem/Solution, Features, Testimonials, CTA
- **Front-loaded value**: Most important benefits immediately visible
- **Community-centered messaging**: Focus on empowering leaders, not technology
- **Clear next steps**: Single focused CTA throughout

## Animations
- **Minimal and purposeful**: Gentle fade-ins on scroll, subtle hover states
- **No distracting effects**: Maintain focus on content and trust-building
- **Smooth transitions**: 300ms duration for state changes

## Accessibility
- **High contrast ratios** (minimum 4.5:1 for body text)
- **Focus indicators** clearly visible for keyboard navigation
- **Alt text** for all images, especially testimonial photos
- **Semantic HTML** structure for screen readers