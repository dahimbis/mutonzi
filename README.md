# BuiltStory - See How Anything Was Built

Take a photo of a building or object and watch how it was likely built in a cartoon step-by-step story.

## Overview

BuiltStory is an educational web application that transforms any photograph of a building, bridge, piece of furniture, electronic device, or everyday object into an animated construction/manufacturing story. Users upload a photo, the app identifies the object, generates a step-by-step build process, creates cartoon illustrations for each stage, and presents them as an animated story with narration.

## Core Features

- **Image upload** with drag-and-drop, file picker, and mobile camera support
- **AI-powered identification** of buildings and objects from photos
- **Customizable stories** with explanation level (simple/student/technical), length (4/6/8 stages), and narration toggle
- **Animated story player** with Framer Motion transitions, auto-advance, and keyboard controls
- **Text-to-speech narration** using the Web Speech API
- **Local story storage** with ability to replay, rename, and delete saved stories
- **Mock mode** that works fully without any API keys
- **Real AI mode** using OpenAI GPT-4o for vision/story + DALL-E 3 for illustrations

## User Flow

1. Upload or take a photo of a building or object
2. AI identifies the object with confidence indicator
3. Confirm or correct the identification
4. Choose story settings (explanation level, length, narration)
5. Watch the animated construction/manufacturing story
6. Replay, share, or save the story

## Screenshots

*Landing page, upload flow, story player, and My Stories page screenshots go here.*

## Technical Architecture

### Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Validation**: Zod
- **Testing**: Vitest + React Testing Library
- **AI**: OpenAI GPT-4o + DALL-E 3 (optional)
- **TTS**: Web Speech API (zero dependencies)
- **Storage**: localStorage (structured for future DB migration)

### AI Pipeline

```
Upload Image → Vision Analysis (GPT-4o) → Structured Story (GPT-4o) → Scene Illustrations (DALL-E 3) → Animated Presentation
```

Each step validates output with Zod schemas. In mock mode, pre-built data and programmatic SVG illustrations replace AI calls.

### Folder Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── create/page.tsx       # Multi-step creation flow
│   ├── story/[id]/page.tsx   # Story player
│   ├── stories/page.tsx      # My Stories
│   └── api/
│       ├── analyze/          # Image analysis endpoint
│       ├── generate-story/   # Story generation endpoint
│       └── generate-scenes/  # Scene illustration endpoint
├── components/
│   ├── landing/              # Hero, CategoryGrid, HowItWorks, SamplePreview
│   ├── upload/               # ImageUploader, ImagePreview
│   ├── identification/       # IdentificationCard, ConfidenceIndicator
│   ├── settings/             # StorySettings
│   ├── player/               # StoryPlayer, StoryStage, PlayerControls, FinalScreen
│   └── shared/               # Header, ErrorState, LoadingExperience, CertaintyBadge
├── lib/
│   ├── ai/
│   │   ├── types.ts          # VisionProvider, StoryProvider, IllustrationProvider
│   │   ├── provider-factory.ts
│   │   ├── mock/             # Mock implementations + data for 7 categories
│   │   └── openai/           # Real OpenAI implementations
│   ├── storage/              # LocalStorage with abstract interface
│   ├── schemas/              # Zod validation schemas
│   ├── prompts/              # AI prompt templates
│   ├── narration/            # Web Speech API wrapper
│   └── svg/                  # Programmatic SVG scene generator
└── types/                    # TypeScript interfaces
```

## Local Setup

### Prerequisites

- Node.js 20.9+
- npm

### Installation

```bash
cd builtstory
npm install
npm run dev
```

Visit http://localhost:3000.

## Environment Variables

| Variable | Description | Required | Default |
|----------|------------|----------|---------|
| `NEXT_PUBLIC_USE_MOCK_AI` | Use mock AI providers | No | `true` |
| `OPENAI_API_KEY` | OpenAI API key for real AI mode | Only if mock=false | - |

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

## Mock Mode

When `NEXT_PUBLIC_USE_MOCK_AI=true` (default), the app uses pre-built data for 7 categories:

- Apartment building
- Single-family house
- Steel suspension bridge
- Wooden dining chair
- Plastic water bottle
- Smartphone
- Running shoe

Mock mode generates programmatic SVG illustrations showing progressive construction. No external API calls are made.

## Real AI Mode

Set in `.env.local`:

```env
NEXT_PUBLIC_USE_MOCK_AI=false
OPENAI_API_KEY=sk-your-key-here
```

This enables:
- GPT-4o vision for image analysis
- GPT-4o for story generation with structured JSON output
- DALL-E 3 for cartoon scene illustrations

Expected costs per story: ~$0.10-0.30 depending on settings.

## Testing

```bash
npm run test:run    # Run all tests once
npm test            # Watch mode
```

Tests cover:
- Zod schema validation (valid + invalid data)
- Mock AI providers (all categories, all settings)
- Local storage operations (save, load, list, delete, rename)
- Provider factory routing logic

## Current Limitations

- The app cannot know the exact construction history from one image
- Some materials may not be visible in the photograph
- Internal structures cannot always be identified from exterior views
- The exact machines and methods may differ by region and era
- Output is an educational reconstruction, not an engineering inspection
- Mock mode illustrations are simple SVGs, not detailed cartoons
- Real AI mode requires OpenAI API key and incurs costs
- Stories are stored in localStorage (limited storage, single device)

## Future Improvements

- Real animated video generation
- Multiple image angles for better analysis
- Location-aware building history
- Voice selection for narration
- Child mode with simpler language
- Engineering mode with specifications
- Exact landmark recognition
- Construction cost estimates
- Historical construction methods
- Teacher lesson plans
- Public story sharing and gallery
- Database storage for cross-device access

## Scripts

| Command | Description |
|---------|------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run tests in watch mode |
| `npm run test:run` | Run tests once |
| `npm run format` | Format code with Prettier |
