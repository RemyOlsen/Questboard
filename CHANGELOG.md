# Changelog

All notable changes to Questboard will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Centralized design tokens for colors, spacing, typography and border radii.
- Type-safe theme integration using Styled Components.
- Reusable button component with primary, secondary, danger and ghost variants.
- Consistent button hover, focus and disabled states.
- Reusable input, textarea and form field components.
- Original quest values as placeholders when editing quests.
- Reusable FormActions component for consistent form action layouts.
- Shared application layout with persistent sidebar and header.
- Sidebar navigation with aitomatic active route styling.
- Questboard sidebar branding and grouped navigation.
- Keyboard focus styling for navigation links.
- Reusable PageHeader component with configurable page actions.
- Reusable StatCard component.
- Quest count and potential XP statistics.
- Reponsive statistics grid.
- Quest list with quest count and individual XP rewards.
- Empty state with shortcut to create the first quest.
- Retry functionality when loading quests fails.
- Dynamic application header breadcrumbs.
- Dashboard with live quest statistics.
- Reusable useQuests hook for shared quest queries.

### Changed

- Updated quest management actions to use shared UI components.
- Standardized modal dimensions, typography and theme styling.
- Improved form action alignment and spacing.
- Simplified quest editing modal headings.
- Replaced the temporary test route with dedicated quests route.
- Standarized sidebar navigation icon dimensions.
- Improved quest management page heading and layout.
- Replaced standalone quest cards with compact quest list items.
- Applied centralized theme styling to quest items.
- Improved quest loading and error states.
- Consolidated quest creation modal handles.
- Replaced the temporary landing page with a personal dashboard.
- Centralized quest query configuration

### Fixed

- Prevented accidental modal dismissal during pending mutations.

## [0.3.0] - 2026-12-25

### Added

- Reusable modal dialogs for quest creation and editing.

### Changed

- Replaced the standalone quest creation form with an Add Quest button.
- Replaced inline quest editing with a dedicated editing dialog.
- Improved separation of responsibilities within quest management components.
- Extracted shared quest form fields into a reusable component.
- Moved quest mutations into dedicated custom hooks.
- Extracted quest API endpoints from Program.cs into a dedicated endpoint class.
- Introduced an ASP.NET Core route group for quest endpoints.

### Fixed

- Prevented modal dismissal during pending mutations.
- Improved alignment consistency between quest creation and editing dialogs.
- Corrected the resource Location header returned after quest creation.
- Corrected misleading backend validation log messages.

## [0.2.0] - 2026-11-26

### Added

- Quest creation, editing, and deletion functionality.
- Backend API endpoints for creating, updating, and deleting quests.
- Quest creation form with title, description, and XP reward fields.
- Inline editing of existing quests.
- Confirmation prompt before deleting quests.
- TanStack Query mutations for quest management.
- Automatic quest list refresh following successful mutations.

### Changed

- Extended quest management from read-only functionality to full CRUD operations.
- Updated the quest card component to support editing and deletion.

## [0.1.0] - 2026-10-27

### Added

- Initial Questboard project structure.
- React frontend with TypeScript and Vite.
- ASP.NET Core Web API backend.
- PostgreSQL database integration using Entity Framework Core and Npgsql.
- Initial Quest entity and database context.
- API endpoint for retrieving quests.
- TanStack Router for frontend navigation.
- TanStack Query for server-state management.
- Styled Components for frontend styling.
- Initial reusable Row and Column layout components.
- Basic quest listing interface.
- CORS configuration for frontend and backend communication.
