# Questboard

Questboard is a gamified productivity application that combines task and project management with RPG progression and idle game mechanics.

The goal is to make everyday productivity more engaging by turning tasks into quests, rewarding progress and allowing users to develop their characters through real-world accomplishments.

## Project Status

**Early development — Pre-MVP (v0.4.0)**

Questboard is being developed incrementally, with an initial focus on establishing a functional productivity system before introducing more advanced game mechanics and collaborative features.

## Features

### Implemented

#### Application and user interface

- Responsive desktop, tablet and mobile layouts.
- Shared application layout with sidebar navigation.
- Mobile navigation drawer.
- Dynamic breadcrumbs and active route indicators.
- Personal dashboard with live quest statistics.
- Centralized, type-safe design system.
- Reusable UI components and consistent styling.

#### Quest management

- Create, view, update and delete quests.
- Dedicated quest management page.
- Modal-based quest creation and editing.
- Quest count and potential XP statistics.
- Input validation and error handling.
- Loading, empty and error states with retry functionality.

#### Backend and data management

- REST API for quest management.
- Persistent quest storage using PostgreSQL.
- Database schema management through Entity Framework Core migrations.
- Organized API endpoints and request DTOs.
- Server-side quest validation.
- Frontend integration with the backend API.
- Server-state management, caching and synchronization using TanStack Query.

### Planned

#### Productivity

- Quest statuses and priorities.
- Due dates and deadlines.
- Quest completion tracking.
- Filtering and sorting.
- Personal quest lists and project management.
- Kanban boards and productivity workflows.
- Productivity statistics and activity tracking.

#### Users and collaboration

- User accounts and authentication.
- User profiles and customization.
- Collaborative projects and team management.

#### Adventure and progression

- Quest completion rewards.
- Character progression, XP and leveling.
- Gold, equipment and upgrades.
- Skills and skill trees.
- Idle combat and monster encounters.

## Technology Stack

### Frontend

- React
- TypeScript
- Vite
- TanStack Router
- TanStack Query
- Styled Components

### Backend

- C#
- ASP.NET Core Web API
- Entity Framework Core
- Npgsql

### Database

- PostgreSQL

### Planned Technologies

- Angular
- Microsoft Azure

## Architecture

Questboard follows a client-server architecture with a separation of responsibilities between the frontend, backend and database.

- **Frontend:** User interface, navigation, user interactions and server-state management.
- **Backend:** API endpoints, business logic, validation and database access.
- **Database:** Persistent storage of application data.

Game mechanics and reward calculations will be handled by the backend to maintain consistent application rules and data integrity.

## Development Approach

Questboard is both a long-term personal software project and a practical learning environment for full-stack development.

Development follows an incremental approach, prioritizing functionality, maintainability and a clear understanding of the underlying technologies.

The development workflow includes:

- Feature-based Git branches.
- Pull requests for integrating changes.
- Conventional Commits.
- Separate development and main branches.
- Incremental feature development and refactoring.
- Semantic versioning and release documentation.

The project is intended to grow from a manageable MVP into a more comprehensive productivity and gamification platform.

## Changelog

See [CHANGELOG.md](./CHANGELOG.md) for version history and notable changes.

## License

See [LICENSE](./LICENSE) for licensing terms.
