# Project memory

## Product intent & audience

- Personal developer portfolio/resume website (Next.js) showcasing projects, skills, education, experience, certifications, achievements, and leadership roles.
- Primary audience: recruiters, hiring managers, and technical peers; project cards should link to real, verifiable GitHub repositories.
- Resume is a living source of truth: portfolio content is kept synchronized with the latest supplied resume PDF, including a downloadable copy in `public/` and a synchronized text version.
- Experience timeline includes detailed extracurricular/leadership roles with full responsibility bullets (e.g., Language Nest Joint Secretary — Data & Documentation Domain, SRKR Engineering College, 2024–2025: documentation for 10+ events/160+ participants, cross-team coordination, event reports/records, leadership & communication growth).
- Profile links include HackerRank and LeetCode, sourced from user-provided URLs.

## Brand personality & voice

- Professional, credible, and evidence-based: only link repositories verified to exist publicly; avoid inventing URLs or details.
- Flagship projects deserve prominence and accurate technical detail (e.g., stack and model names).

## Visual design & UX direction

- Existing design language is respected; changes layer into it rather than redefining it.
- Hero section features floating technology/skill badges (includes ML and DL) around the hero visual.
- Featured projects (e.g., Diabetic Retinopathy Detection) get clear visual prioritization within the current styling system.
- Profile cards contain external profile links; repository cards show GitHub descriptions and fall back to curated, meaningful per-repo descriptions when GitHub returns none.
- Per `.bolt/prompt`: Tailwind + shadcn/ui + lucide-react icons; no extra UI/icon packages; `"use client"` on hook-using components rendered server-side.

## Decisions, constraints & rationale

- Project data lives in a central data structure; updates flow to visible cards, metadata, and downloadable resume text.
- GitHub repo links added only for exact public-repo matches (confirmed: Diabetic Retinopathy Detection, MediSense, Recipe Recommendation System). Health Parishkar's GitHub button points to the profile since no exact repo was verified.
- Verify GitHub matches via public repository listings when profile page text doesn't render repo names.
- Run build/lint checks after content changes; fix typos and icon mappings surfaced during verification.
- No secrets stored in memory; credentials belong in secure storage.

## Open questions & assumptions

- Assumed the latest supplied resume reflects current preferred content; confirm on future resume updates.
- Whether Health Parishkar has a public repo to link instead of the profile.
- Which other projects, if any, should receive featured treatment.
- Whether non-verified profile-only project links should be removed if repos never surface.
- Whether additional coding profiles (e.g., Codeforces) should be added alongside HackerRank/LeetCode.