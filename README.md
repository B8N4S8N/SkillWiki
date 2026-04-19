# Skillwiki

A wiki platform for AI agent skills. Share, discover, and install skills to enhance your AI workflows. Built for Cursor, Claude, and other AI agents.

![Skillwiki](https://img.shields.io/badge/Skillwiki-AI%20Skills%20Platform-blue)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-4-cyan)

## Features

- **Skill Sharing**: Upload and share your agent skills with the community
- **AI-Powered Auto-Tagging**: Gemini Flash Lite automatically generates tags and categorizes skills
- **One-Click Install**: Copy skills to clipboard or install via CLI
- **Visual Mind Map**: Interactive graph of skill relationships
- **Community Ratings**: Rate and review skills to surface the best content
- **Dark/Light Mode**: Full theme support with system preference detection
- **User Profiles**: Track reputation, badges, and skill creation stats
- **Gamification**: Earn badges for contributions and engagement

## Tech Stack

- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Auth**: Clerk
- **AI**: Google Gemini Flash Lite
- **Visualization**: React Flow
- **Hosting**: Vercel

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account
- Clerk account
- Google AI API key

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/skillwiki.git
cd skillwiki/my-app
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your credentials:
```env
# Database
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Auth
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
CLERK_WEBHOOK_SECRET=your_webhook_secret

# AI
GOOGLE_AI_API_KEY=your_google_ai_api_key
```

4. Set up the database:
   - Create a new Supabase project
   - Run the migrations in `supabase/migrations/000001_initial_schema.sql`
   - Configure RLS policies (included in migration)

5. Run the development server:
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### Setting up Clerk Webhooks

1. In your Clerk Dashboard, go to Webhooks
2. Add endpoint: `https://your-domain.com/api/webhooks/clerk`
3. Select events: `user.created`, `user.updated`, `user.deleted`
4. Copy the Signing Secret to `CLERK_WEBHOOK_SECRET`

## Project Structure

```
my-app/
├── app/
│   ├── (app)/                 # Main app with header/footer
│   │   ├── dashboard/         # User dashboard
│   │   ├── mindmap/           # Visual skill graph
│   │   └── skills/            # Skills pages
│   │       ├── create/        # Create skill form
│       ├── [slug]/            # Skill detail (dynamic)
│   ├── api/                   # API routes
│   │   ├── skills/            # Skills CRUD
│   │   └── webhooks/clerk/    # Clerk sync
│   ├── page.tsx               # Landing page
│   └── layout.tsx             # Root layout
├── components/
│   ├── ui/                    # shadcn components
│   ├── layout/                # Layout components
│   └── skill/                 # Skill-specific components
├── lib/
│   ├── ai/                    # AI integration
│   ├── db/                    # Database client
│   └── utils/                 # Utilities
├── types/                     # TypeScript types
├── supabase/
│   └── migrations/            # Database migrations
└── skillwiki-cli/             # CLI package
```

## CLI Tool

The `skillwiki-cli` package allows users to install skills from the command line.

### Install CLI globally
```bash
npm install -g skillwiki-cli
```

### Usage

```bash
# Search for skills
skillwiki search "react hooks"

# Install a skill
skillwiki install react-hooks-best-practices

# List installed skills
skillwiki list

# Initialize in your project
skillwiki init
```

### CLI Development
```bash
cd skillwiki-cli
npm install
npm run build
npm link  # For local testing
```

## Database Schema

### Core Tables

- **users**: Synced from Clerk, includes reputation and stats
- **skills**: Core skill content with AI-generated metadata
- **tags**: Auto-generated and user-added tags
- **skill_tags**: Many-to-many relationship
- **ratings**: User ratings with reviews
- **comments**: Nested comments on skills
- **skill_relationships**: Graph relationships for mind map
- **user_installs**: Track skill installs
- **badges**: Gamification badges

### Key Features

- Full-text search on skills
- RLS policies for security
- Triggers for updating stats
- Indexes for performance

## AI Auto-Tagging

Skills are automatically analyzed by Gemini Flash Lite to generate:
- Relevant tags (5-10 with confidence scores)
- Optimized descriptions
- Complexity levels
- Search keywords
- Related skill suggestions

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy

### Environment Variables for Production

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
CLERK_WEBHOOK_SECRET=
GOOGLE_AI_API_KEY=
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/my-feature`
5. Submit a pull request

## Roadmap

- [x] MVP with skill CRUD
- [x] AI auto-tagging
- [x] Mind map visualization
- [x] CLI tool
- [ ] Cursor extension
- [ ] Skill collections
- [ ] Version control
- [ ] Premium skills marketplace
- [ ] Team workspaces

## License

MIT License - see LICENSE file

## Support

- Documentation: [https://skillwiki.dev/docs](https://skillwiki.dev/docs)
- Issues: [GitHub Issues](https://github.com/yourusername/skillwiki/issues)
- Discussions: [GitHub Discussions](https://github.com/yourusername/skillwiki/discussions)

---

Built with ❤️ for the AI community.
