# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

The CDC App is a Node.js/Express application that helps users discover customer feedback for their projects by monitoring Reddit communities. It uses OAuth integration with Reddit to authenticate users, discover relevant subreddits based on project keywords, and continuously monitor posts and comments for insights.

## Development Commands

- **Start server in production**: `npm start`
- **Start server in development mode**: `npm dev` (uses nodemon for auto-reload)
- **Database migration**: `npx prisma migrate dev`
- **Database reset**: `npx prisma migrate reset`
- **Generate Prisma client**: `npx prisma generate`
- **View database**: `npx prisma studio`

## Required Environment Variables

The application requires these environment variables to function:
- `REDDIT_CLIENT_ID` - Reddit OAuth app client ID
- `REDDIT_CLIENT_SECRET` - Reddit OAuth app client secret  
- `REDDIT_CALLBACK_URL` - OAuth callback URL
- `OPENAI_API_KEY` - OpenAI API key for content generation
- `SESSION_SECRET` - Express session secret
- `DATABASE_URL` - SQLite database connection string
- `PORT` - Server port (defaults to 3000)

## Architecture Overview

### Core Application Structure
- **Entry Point**: `src/index.js` - Express server setup with middleware, routes, and monitoring service initialization
- **Authentication**: Passport.js with Reddit OAuth strategy configured in `src/config/passport.js`
- **Database**: Prisma ORM with SQLite, schema defined in `prisma/schema.prisma`
- **API Routes**: RESTful endpoints organized in `src/routes/` (auth, projects, posts)
- **Business Logic**: Service layer in `src/services/` handling core functionality

### Data Model
The application manages five main entities:
- **User**: Reddit OAuth users with stored access tokens
- **Project**: User-created projects with descriptions and metadata
- **Community**: Discovered Reddit communities linked to projects
- **Post**: Reddit posts created or monitored for projects
- **Comment**: Reddit comments on posts with sentiment analysis
- **Painpoint**: Extracted customer pain points from comments

### Key Services
- **MonitoringService**: Cron job that runs every minute to fetch new comments from Reddit posts and store them in the database
- **CommunityService**: Uses OpenAI to extract keywords from project descriptions and discovers relevant subreddits via Reddit API
- **PostService**: Generates AI-drafted posts for engaging with discovered communities
- **InsightService**: Placeholder service for analyzing collected data

### Authentication Flow
Users authenticate via Reddit OAuth, storing access tokens in the database for ongoing API access. All project-related endpoints require authentication via the `isAuthenticated` middleware.

### Background Processing
The application includes a monitoring service that continuously polls Reddit for new comments on tracked posts, enabling real-time customer feedback collection.

## Key Integration Points

- **Reddit API**: Used for OAuth, subreddit discovery, post creation, and comment monitoring
- **OpenAI API**: Used for keyword extraction and content generation
- **Prisma Client**: Database operations throughout the application
- **Passport Sessions**: User authentication state management

## Development Notes

- The monitoring service runs automatically on server start and executes every minute
- Database schema changes require running `npx prisma migrate dev` 
- Reddit OAuth tokens are stored as JSON in the database and used for API authentication
- The application uses SQLite for development but can be configured for other databases via Prisma