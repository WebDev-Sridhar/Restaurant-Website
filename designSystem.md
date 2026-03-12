# Design System — Premium Restaurant Website

## Purpose

This design system defines the visual language for the restaurant website.

The goal is to create a **luxury restaurant digital experience** with consistent spacing, typography, colors, and motion.

The UI should feel:

* modern
* elegant
* minimal
* premium

Avoid generic UI patterns.

---

# Color Palette

Primary Background

```
#0f0f0f
```

Secondary Background

```
#1a1a1a
```

Surface / Cards

```
#1f1f1f
```

Accent Gold

```
#c8a96a
```

Accent Dark Gold

```
#a88445
```

Primary Text

```
#ffffff
```

Secondary Text

```
#b5b5b5
```

Border Color

```
#2a2a2a
```

---

# Typography

Use a modern luxury font style.

Suggested pairing:

Heading Font
Elegant serif or display font.

Example

```
Playfair Display
```

Body Font

Clean modern sans-serif.

Example

```
Inter
```

---

# Typography Scale

Hero Title

```
text-6xl
text-7xl (large screens)
```

Section Title

```
text-4xl
```

Subheading

```
text-xl
```

Body Text

```
text-base
```

Small Text

```
text-sm
```

---

# Layout Grid

Max container width

```
1280px
```

Standard container

```
mx-auto px-6
```

Section spacing

```
py-24
```

Small sections

```
py-16
```

---

# Spacing System

Use Tailwind spacing scale.

Common spacing:

Small gap

```
gap-4
```

Medium gap

```
gap-6
```

Large gap

```
gap-10
```

Section spacing

```
py-20
py-24
```

---

# Card Design

Menu cards and UI cards should follow these rules.

Background

```
bg-[#1f1f1f]
```

Border

```
border border-[#2a2a2a]
```

Border Radius

```
rounded-xl
```

Hover Effect

```
hover:-translate-y-2
hover:shadow-xl
transition duration-300
```

---

# Button Styles

Primary Button

Background

```
bg-[#c8a96a]
```

Text

```
text-black
```

Hover

```
hover:bg-[#a88445]
```

Padding

```
px-6 py-3
```

Border Radius

```
rounded-lg
```

Secondary Button

Border

```
border border-[#c8a96a]
```

Text

```
text-[#c8a96a]
```

Hover

```
hover:bg-[#c8a96a]
hover:text-black
```

---

# Image Style

Images should feel cinematic.

Rules

* large hero images
* minimal gallery images
* high quality food photos
* avoid clutter

Hover animation

```
hover:scale-105
transition duration-500
```

---

# Icon System

Icons must be SVG.

Icons must be exported from:

```
src/icons/icons.jsx
```

Use simple stroke style icons.

Common icon size

```
w-5 h-5
w-6 h-6
```

---

# Animation Rules

Use **Framer Motion**.

Animation duration

```
0.4s – 0.6s
```

Easing

```
easeOut
```

---

# Scroll Reveal Animation

Sections should animate on scroll.

Example pattern

* fade in
* slight upward motion

Movement

```
y: 40px → 0
```

Opacity

```
0 → 1
```

---

# Hover Animation

Card hover

```
translateY(-8px)
scale(1.02)
```

Button hover

```
scale(1.05
```

Image hover

```
scale(1.05)
```

---

# Navbar Style

Navbar must be:

* transparent over hero
* blurred background when scrolling
* sticky

Height

```
h-20
```

---

# Hero Section Design

Hero must feel cinematic.

Layout:

Left side

Large heading
Short description
CTA buttons

Right side

Premium food image

Hero height

```
min-h-screen
```

---

# Menu Layout

Menu items must appear as cards.

Each card contains

* image
* dish name
* price
* add to cart button

Grid layout

```
grid grid-cols-1
md:grid-cols-2
lg:grid-cols-3
```

---

# Gallery Layout

Use masonry style grid.

Hover overlay

```
opacity transition
```

Image zoom

```
scale hover
```

---

# Reservation Form

Inputs must follow consistent styling.

Background

```
bg-[#1f1f1f]
```

Border

```
border-[#2a2a2a]
```

Focus ring

```
focus:ring-[#c8a96a]
```

---

# Cart Drawer

Cart must slide from right.

Width

```
w-96
```

Animation

Slide in

```
x: 100% → 0
```

---

# Visual Consistency Rules

Always maintain

consistent spacing
consistent typography
consistent colors

Avoid mixing styles.

Every component should feel like it belongs to the same design system.

---

# Final Goal

The website must look like a **premium restaurant brand experience**.

It should feel:

luxury
clean
modern
minimal

Every interaction should feel **smooth and elegant**.
