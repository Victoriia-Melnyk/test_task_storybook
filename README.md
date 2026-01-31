# UI Components with Storybook

This project contains a small set of reusable UI components built with **React**, **TypeScript**, and **Storybook**.

## Setup

### Requirements

- Node.js (LTS recommended)
- npm

### Install dependencies

```bash
npm install
```

### Run Storybook

```bash
npm run storybook
```

Storybook will be available at: http://localhost:6006

### 🧩 Components Overview

## Input

A fully controlled input component.

Features:

- Supports text, password, and number types

- Password visibility toggle (eye icon)

- Optional clear button (clearable)

- Controlled via value and onChange

Text input

![Text Input](screenshots/input/text.png)

Password + clearable

![Password Clearable Input](screenshots/input/password-clearable.png)

## Toast

A notification component for user feedback.

Features:

- Appears at the bottom-right corner

- Supports types: success, error, info, warning

- Auto-dismisses after a given duration

- Optional close button (closable)

Success state

![Toast Success](screenshots/toast/success.png)

Warning state

![Toast Warning](screenshots/toast/warning.png)

## Sidebar Menu

A slide-in navigation menu.

Features:

- Slides in from the right

- Supports one-level and two-level nested items

- Accordion-style expandable submenus

- Closes when clicking on the backdrop or close button

- Open/closed state is controlled by the parent component

One-level menu (open)

![Sidebar One Level](screenshots/sidebar/one-level-open.png)

Two-level menu (open)

![Sidebar Two Level](screenshots/sidebar/two-level-open.png)

## Storybook

Storybook UI overview

![Storybook Overview](screenshots/storybook-overview.png)
