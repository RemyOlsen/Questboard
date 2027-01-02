# Changelog

All notable changes to Questboard will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Persistent quest statuses with Todo, In Progress, Completed and Archived states.
- Dedicated PATCH endpoint for updating quest statuses.
- Server-side validation of quest status updates.
- Reusable select component integrated with the design system.
- Color-cored quest status selection directly from the quest list.
- Quest statistics for in-progress and completed quests.
- Persistent quest priorities with Low, Medium, High and Urgent levels.
- Dedicated PATCH enpoint for updating quest priorities.
- Server-side validation of quest priority updates.
- Color-coded quest priority selection directly from the quest list.
- Optional, persistent quest due dates.
- Dedicated PATCH endpoint for assigning, updating and removing quest due dates.
- Native date selection directly from the quest list.
- Color-coded deadline states.
- Overdue, Due today and Due tomorrow indicators.
- Timezone-safe calendar date comparisons.
- Optional, persistent quest effort estimation using Fibonacci-based effort points.
- Server-side validation of supported effort values.
- Backend-controlled reward calculations based on quest effort.
- Calculated Adventurer XP, Gold and Supplies reward previews in quest API responses.
- Dedicated API endpoint for calculating quest reward previews.
- Interactive effort picker with descriptive effort levels and keyboard navigation.
- Live reward previews in quest creation and editing dialogs.
- Remaining effort and overdue quest statistics.
- Animated XP distribution bar showing available, in-progress and completed quest reward previews.
- Color-coded sparkle effects when XP distribution segments expand.
- Reduced-motion support for XP distribution animations and particle effects.
- Compact effort and calculated reward indicators in quest list items.

### Changed

- Quest statuses are represented as strings in API responses.
- Potential XP now exclused completed and archived quests.
- Centralized quest statistics across the dashboard and quest management page.
- Semantic icon colors for quest statistics cards.
- Grouped quest status and priority into a shared metadata row.
- Prevented conflicting quest actions during pending priority update.
- Extended quest metadata with deadline management.
- Replaced manual XP reward input with optional quest effort estimation.
- Updated dashboard and quest management statistics to use calculated reward previews.
- Distinguished potential XP and completed quest reward previews from actual earned XP.
- Excluded unestimated quests from remaining effort calculations.
- Improved responsive StatCard layouts for quest reward previews.
- Replaced legacy XP values in quest list items with calculated reward previews.
- Improved responsive quest list layouts using CSS container queries.
- Standardized reward alignment across quest list items.

### Fixed

- Fixed deadline message overflow in narrow quest list layouts.
- Fixed inconsistent quest ordering after updates and refreshes.

### Removed

- Legacy manually assigned quest XP values from API contracts, frontend types and form state.
- Obsolete XpReward database column, replaced by server-calculated reward previews based on quest effort.

## [0.4.0] - 2026-12-26

### Added

- Centralized design tokens for colors, spacing, typography, border radii and responsive breakpoints.
- Type-safe theme integration using Styled Components.
- Reusable Button component with primary, secondary, danger and ghost variants.
- Reusable Input, Textarea, FormField and FormActions components.
- Reusable PageHeader and StatCard components.
- Shared application layout with persistent desktop sidebar and header.
- Questboard branding and grouped sidebar navigation with automatic active route styling.
- Dynamic application header breadcrumbs.
- Quest management page with quest count and potential XP statistics.
- Personal dashboard with live quest statistics.
- Empty state with a shortcut to create the first quest.
- Retry functionality when loading quests fails.
- Reusable useQuests hook for shared quest queries.
- Responsive mobile navigation drawer with keyboard and backdrop dismissal.
- Consistent keyboard focus styling for interactive components.

### Changed

- Applied centralized theme styling across the application.
- Updated quest management actions and forms to use shared UI components.
- Standardized modal dimensions, typography and styling.
- Improved form action alignment and spacing.
- Simplified quest editing modal headings.
- Added original quest values as placeholders when editing quests.
- Replaced the temporary test route with a dedicated quests route.
- Replaced standalone quest cards with compact quest list items.
- Replaced the temporary landing page with a personal dashboard.
- Improved quest loading and error states.
- Consolidated quest creation modal handlers and quest query configuration.
- Adapted application layout, statistics grids and quest items for mobile and tablet screens.

### Fixed

- Prevented accidental modal dismissal during pending mutations.
- Prevented mobile navigation from remaining open when switching to the desktop layout.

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
