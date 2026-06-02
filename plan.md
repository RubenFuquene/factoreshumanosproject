# React Docker Migration Plan

## Goal

Convert static HTML project into React app with Dockerized environment.

Rules:

* Output: code only
* Small context windows
* One task per conversation
* Avoid large file pastes
* Ask mode for questions
* Agent mode only for multi-file changes

---

## Phase 1: Inspect Existing HTML

Objective:

* Understand structure
* Detect reusable sections
* Identify assets

Tasks:

* Extract pages
* Identify repeated layouts
* List CSS files
* List JS dependencies
* Identify forms
* Identify routes/navigation
* Detect external libraries

Prompt:

Stack: React, Vite, Docker, Typescript
Task: analyze HTML structure only
Output: markdown tree only
Do not refactor yet

---

## Phase 2: Create Base Project

Objective:

* Minimal React setup

Tasks:

* Create React app
* Configure Typescript
* Configure ESLint
* Configure folder structure

Prompt:

Stack: React, Vite, Typescript
Task: create minimal project structure
Output: files separately
No explanations

Suggested structure:

src/
components/
layouts/
pages/
hooks/
services/
styles/
assets/
routes/
types/

---

## Phase 3: Docker Setup

Objective:

* Local reproducible environment

Tasks:

* Dockerfile
* docker-compose
* Hot reload
* Production build

Prompt:

Stack: Docker + React Vite
Task: create Docker setup
Need:

* dev container
* production container
* bind mounts
* hot reload

Output: separated files only

---

## Phase 4: Migrate Layout

Objective:

* Move HTML skeleton first

Tasks:

* Navbar
* Footer
* Containers
* Main layout

Rules:

* No business logic
* No API integration
* No styling changes

Prompt:

Convert HTML layout to React component

Rules:

* preserve classes
* no redesign
* split components only when repeated

---

## Phase 5: Migrate Pages Incrementally

Rule:

One page = one conversation

Workflow:

HTML page
→ migrate page
→ validate render
→ commit
→ next page

Prompt:

Convert single page only

Rules:

* preserve CSS classes
* no optimization
* no new libraries
* output files separately

---

## Phase 6: State and Logic

Tasks:

* forms
* interactions
* state management

Rules:

* local state first
* avoid global state early

Prompt:

Task: migrate interaction logic only

Rules:

* React hooks only
* no extra libraries unless needed
* preserve behavior

---

## Phase 7: Routing

Tasks:

* page routing
* navigation

Prompt:

Task: create routing

Stack:

* react-router

Rules:

* lazy load pages
* keep route tree simple

---

## Phase 8: Optimization

Tasks:

* cleanup
* remove duplicated code
* split components
* accessibility review
* performance review

Prompt:

Task: optimize existing code only

Rules:

* no functional changes
* preserve behavior

---

## Phase 9: Build Validation

Checklist:

* docker build works
* docker compose works
* no console errors
* pages render
* routes work
* responsive validation
* accessibility validation
* lighthouse baseline

---

## Git Strategy

Commit examples:

feat: initialize react app

feat: migrate navbar

feat: migrate homepage

feat: add docker setup

refactor: split repeated components

fix: preserve legacy styles

---

## Copilot Credit Rules

Use Haiku / Mini:

* rename variables
* explain errors
* format code
* small fixes

Use Sonnet / GPT-4o:

* component migration
* tests
* debug logic

Use GPT-5 / Opus:

* architecture
* Docker strategy
* refactors
* multi-file tasks

---

## Context Rules

Never:

* paste entire project
* ask multiple tasks together
* mix architecture with bug fixing
* migrate multiple pages together

Always:

* open fresh conversation per task
* close unused tabs
* send minimal files
* keep prompts stack-specific
