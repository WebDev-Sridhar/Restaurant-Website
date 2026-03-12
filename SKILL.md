# Frontend Skill Guide — Premium Restaurant Website

## Project Goal

Build a **luxury restaurant website UI** that feels like a high-end digital experience rather than a standard template site.

The design should feel comparable to **premium agency websites** and modern restaurant brands.

The focus is on:

* Visual storytelling
* Elegant motion design
* Clean architecture
* Data-driven structure
* Smooth user experience

This project must prioritize **UI quality and animation** above all else.

---

# Tech Stack

The project must be built using:

* **React (Vite)**
* **TailwindCSS**
* **Framer Motion**

No backend is required.

All data must come from **local data files**.

---

# Design Philosophy

The website must feel:

* Luxurious
* Minimal
* Elegant
* Modern
* Cinematic

Avoid generic layouts or typical AI-generated structures.

Think like a **creative frontend developer working in a digital agency**.

Prioritize:

* whitespace
* large typography
* visual hierarchy
* subtle motion

---

# Color System

Theme:

Background

* charcoal black
* dark grey

Accent

* golden brown
* warm amber

Text

* soft white
* muted grey

Avoid bright colors.

The visual style should resemble **premium restaurant branding**.

---

# Animation System

Animations are required throughout the website.

Use **Framer Motion** for all animations.

Required animation types:

Section reveal
Fade + slide on scroll
Text reveal animation
Image zoom on hover
Card hover elevation
Button glow hover
Smooth transitions between sections

Animations should feel **smooth, subtle, and premium**.

Avoid excessive or distracting animations.

---

# UI Design Rules

Follow these layout rules:

* large hero section
* bold typography
* clean spacing
* minimal image usage
* premium card layouts

Avoid:

* overcrowded pages
* generic bootstrap grids
* repetitive sections

Each section should feel **crafted and purposeful**.

---

# Image Guidelines

Images must come from **Unsplash**.

Use:

* high-quality food photography
* restaurant interior photography

Avoid filling the page with too many images.

Use images sparingly to maintain a premium look.

Store all images inside:

assets/images

Folders:

hero
menu
gallery
featured

---

# Data Architecture

Do NOT hardcode data inside components.

All content must come from data files.

Create:

src/data

restaurantData.js
categories.js
menuItems.js
featuredItems.js
galleryData.js

Menu must be **easy to edit by the restaurant owner**.

Use clean JSON-style objects.

---

# Icons System

Create a centralized icon system.

File:

src/icons/icons.jsx

All SVG icons must be exported from this file.

Example icons:

CartIcon
MenuIcon
ReservationIcon
PhoneIcon
LocationIcon
StarIcon

Components must import icons from this file.

---

# Component Architecture

Follow a modular component structure.

Components must be grouped by feature.

Example:

components/home
components/menu
components/gallery
components/reservation
components/cart

Keep components small and reusable.

---

# Website Pages

The website must include:

Home
Menu
Gallery
Reservation
Contact

No login system.

No backend.

---

# Homepage Layout

Sections:

Hero
Featured Dishes
About Restaurant
Menu Preview
Gallery Preview
Reservation CTA
Contact Preview

Hero section must include:

large headline
premium food image
two buttons:

View Menu
Book a Table

---

# Menu Page

Display food categories.

Example categories:

Tiffin
Soups
Starters
Biryani
Main Course
Breads
Rice & Noodles

Each menu item card must contain:

food image
name
price
add to cart button

Cards must have hover animations.

---

# Gallery Page

Use a **clean masonry grid layout**.

Hover effects:

zoom image
fade overlay

The gallery should feel elegant and minimal.

---

# Reservation Page

Reservation form fields:

Name
Phone
Date
Time
Guests

Customers can also **add food items to their table before arriving**.

This allows restaurants to prepare food quickly.

---

# Cart System

Cart must allow:

Add item
Remove item
Update quantity

Cart must be connected to the reservation.

Cart should open as a **drawer panel**.

---

# WhatsApp Ordering

When the customer submits an order:

Generate a WhatsApp message containing:

Customer name
Reservation date
Reservation time
Guests
Ordered items
Total price

Open WhatsApp using:

https://wa.me/

Format the message clearly.

---

# Google Maps Data

Use the restaurant listing:

Siragugal Restaurant

Extract information such as:

name
address
phone
coordinates

Store this in:

restaurantData.js

---

# Code Quality Rules

All components must:

use functional React components
be clean and readable
avoid unnecessary complexity

Use Tailwind utility classes for styling.

Avoid inline CSS.

---

# Performance Rules

Images must be optimized.

Animations should not affect performance.

Avoid heavy libraries.

---

# Development Workflow

The model must follow this process:

1. Plan the layout first.
2. Create the project structure.
3. Create data files.
4. Create components.
5. Implement animations.
6. Connect data to UI.

Never start coding without planning.

---

# Final Objective

Deliver a **premium restaurant website UI** that feels like a professionally designed digital product.

The website should feel:

clean
luxurious
modern
high-end

The user experience should feel smooth, elegant, and refined.
