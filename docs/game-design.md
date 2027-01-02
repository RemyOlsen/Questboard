# Questboard

**Game design & development plan** · Design draft 01 · 28 December 2026

> While you work on your goals, your adventurer explores the world. When you return, you decide where the journey goes next.

This draft records the proposed direction after v0.4.0. Reward values, unlock levels, region names and future release targets are examples for playtesting. The roadmap distinguishes existing work from planned features.

## 01. The gameplay loop

Give players two things to look forward to when they come back to the board. They can mark a real accomplishment as finished and discover what their adventurer found while they were away.

```mermaid
flowchart TD
    A[Plan quests and choose an adventure] --> B[Work on a real task]
    A --> C[Adventure automatically]
    B --> D[Complete quest for XP, gold and supplies]
    C --> E[Collect combat XP, loot and materials]
    D --> F[Choose talents, gear and expeditions]
    E --> F
    F --> G[Challenge bosses and unlock regions]
    G --> A
```

### Three reasons to come back

| Rhythm           | What the player experiences                                      |
| ---------------- | ---------------------------------------------------------------- |
| Minutes to hours | Finish a task, collect a reward or upgrade a weapon.             |
| Days to weeks    | Learn a talent, defeat a boss or reach a new region.             |
| Months           | Develop a build, complete collections and contribute to a guild. |

### Design principles

Keep the board fully usable with the game switched off. Never lock planning, collaboration or essential features behind character levels. Let small accomplishments count and larger ones feel special. A player can go on vacation without losing progress.

> A good day in Questboard might involve ten minutes of game decisions and several hours spent doing the things the player cares about.

## 02. A day in Questboard

At 09:00, collect the overnight loot, upgrade a weapon and send the adventurer into Whispering Woods. Add five real tasks to the board. The preview shows the base rewards for finishing them.

| Quest                      | Effort | XP  | Gold | Supplies |
| -------------------------- | ------ | --- | ---- | -------- |
| Implement quest completion | Large  | 150 | 75   | 3        |
| Write backend tests        | Medium | 100 | 50   | 2        |
| Update the changelog       | Tiny   | 50  | 25   | 1        |
| Practice drawing           | Medium | 100 | 50   | 2        |
| Exercise                   | Small  | 75  | 40   | 1        |
| Daily total                |        | 475 | 240  | 9        |

### 10:30 / First completion

Finish the completion endpoint. A small notification confirms 150 Adventurer XP, 75 gold and three supplies. The adventurer keeps fighting while the player moves on to testing. No modal needs dismissing.

### 13:00 / A lunchtime decision

The adventurer reached Combat Level 8 and found a rare sword. Equip it and choose between a longer expedition and saving supplies for a dungeon.

### 17:00 / A new talent

Finishing the development tasks earns enough XP for a level. Choose a lasting benefit such as 5% more quest gold, 10% more attack or 10% better material discovery.

### 21:00 / A new destination

Drawing practice and exercise finish the day’s plan. A weekly goal unlocks a chest. Upgrade equipment, challenge a boss and send the adventurer into the newly opened region overnight.

> The daily total excludes bonuses and idle loot. A shorter day still earns rewards for whatever the player finished.

## 03. Effort and rewards

Replace the editable XP field in both quest forms with optional effort. A quick task like “Buy milk” can go straight onto the board. A team planning a feature can estimate its relative size.

### Example quest

Implement user authentication. Add registration, login and protected endpoints. Priority is High, effort is Large (5 points) and the due date is 15 January. The backend previews 150 XP, 75 gold and three expedition supplies.

### Starting reward table

| Effort      | Points | Example                 | XP  | Gold | Supplies |
| ----------- | ------ | ----------------------- | --- | ---- | -------- |
| Unestimated | —      | Capture a quick task    | 50  | 25   | 1        |
| Tiny        | 1      | Fix a typo              | 50  | 25   | 1        |
| Small       | 2      | Build a button          | 75  | 40   | 1        |
| Medium      | 3      | Implement a form        | 100 | 50   | 2        |
| Large       | 5      | Add quest editing       | 150 | 75   | 3        |
| Very Large  | 8      | Add drag and drop       | 200 | 100  | 4        |
| Huge        | 13     | Add authentication      | 275 | 140  | 5        |
| Epic        | 21     | Deliver a major feature | 350 | 175  | 6        |

### Why the curve flattens

A flat 50 XP per point gives an Epic quest 1,050 XP. The proposed table gives it 350 XP, seven times the Tiny reward for 21 times the points. This reduces the payoff from inflating estimates. A server-side table also makes each tier easy to tune.

Five Tiny quests still earn 250 XP against 150 for one Large quest. Breaking work down can be useful. Watch for excessive splitting before adding rules for parent quests and subtasks.

> Keep effort independent of urgency. Future projects could display story points, T-shirt sizes, time estimates or no estimates at all.

## 04. When a quest pays out

The first valid completion of an ordinary quest grants its reward. The player can correct mistakes, reopen work and tidy the board without losing anything already earned.

| State      | Board meaning           | Game behaviour                                              |
| ---------- | ----------------------- | ----------------------------------------------------------- |
| Todo       | Planned work            | Show the reward preview. Creation pays nothing.             |
| InProgress | Active work             | Offer optional focus sessions. Changing state pays nothing. |
| Completed  | Finished work           | Grant rewards once and show a brief confirmation.           |
| Archived   | Hidden from active work | Retain history and all previous rewards.                    |

### Reopening and recurring work

A Large quest moves from InProgress to Completed and pays 150 XP. Moving it back to InProgress and finishing again pays zero. Archiving and restoring it also pays zero. A recurring quest can earn rewards again through a new occurrence with its own identity.

### Priority guides attention

An urgent production typo can be Tiny. A low-priority architectural change can be Epic. Use priority for sorting, recommendations and team coordination. Paying a Critical bonus would encourage players to mark everything Critical.

### Deadlines guide planning

Keep overdue, today and tomorrow indicators useful. An overdue task still earns its full reward. Consider cosmetic achievements for ten on-time completions, meeting a project deadline or clearing an overdue backlog. Avoid financial or XP penalties for missed dates.

### Optional focus sessions

A future 25-minute focus session could grant 10% faster combat for 30 minutes. Leaving a task in progress overnight grants no focus bonus. Work outside a computer remains equally eligible for normal completion rewards.

> Reward the accomplishment once. A status change is only evidence of what happened, and the backend must check the reward history.

## 05. Two kinds of progression

Real-world accomplishments build an Adventurer level. Automatic battles build a Combat level. Equipment gives players a way to spend the resources they earn from both activities.

| Progression | Main source              | What changes                                 |
| ----------- | ------------------------ | -------------------------------------------- |
| Adventurer  | Real-world quest XP      | Permanent unlocks and talent choices         |
| Combat      | Defeated enemies         | Health, attack and defence                   |
| Equipment   | Gold, loot and materials | Gear, build choices and combat effectiveness |

### Why choose a hybrid?

User-entered XP lets a single quest skip the game. Effort alone still rewards inflated estimates. Time alone can penalize an experienced person who solves a problem quickly. A gold-only quest reward leaves players waiting for combat to turn a real achievement into a level.

The hybrid gives immediate progress and a choice about what to buy or explore. Start combat with three attributes. Attack speed, critical chance and critical damage can come later.

### A first leveling curve

XP needed for the next Adventurer level = 250 + (current level - 1) × 100.

| Current level | 1   | 2   | 3   | 5   | 10    | 20    | 50    |
| ------------- | --- | --- | --- | --- | ----- | ----- | ----- |
| XP to advance | 250 | 350 | 450 | 650 | 1,150 | 2,150 | 5,150 |

Five Medium quests earn 500 base XP. Starting at level 1, that gives a player level 2 with 250 of the next 350 XP already earned. Carry excess XP across level boundaries.

### Illustrative unlocks

Level 1 opens basic adventures, 2 the equipment shop, 3 expeditions, 5 a first talent and 8 crafting. Levels 10, 15 and 20 add specialization, companions and advanced expeditions. A second talent branch and guild progression could follow at 25 and 30.

> Simulate 30, 90 and 365 days before committing to the curve. Include occasional players and people who work in bursts.

## 06. Expeditions and offline play

Expedition supplies give real-world tasks a concrete effect on the next adventure. Basic combat stays free. Even after a quiet week, the player can return to a character who has been active.

| Activity       | Cost                | Main reward                          |
| -------------- | ------------------- | ------------------------------------ |
| Patrol         | Free                | Basic combat XP and common loot      |
| Expedition     | Supplies            | Faster progress and better materials |
| Dungeon        | Supplies            | Rare gear and special encounters     |
| Boss encounter | Unlock requirements | New regions and distinctive loot     |
| Gathering      | Free                | Crafting materials                   |

### What five supplies buy

Fixing button alignment earns one supply, implementing due dates earns three and updating the README earns one. With five supplies, a player could fund a four-hour expedition, run two shorter trips at two supplies each or save everything for a dungeon.

### Returning after time away

Record the activity and its last processed time on the server. When the player returns, calculate the elapsed adventure and settle the rewards once. A refresh or second browser tab must never collect the same interval twice.

> Welcome back! In 6 hours and 24 minutes your adventurer defeated 384 enemies, earned 1,240 Combat XP and found 36 Oak Wood, two Moonstones and rare Moonlit Leather Gloves with +8 defence and +3% attack speed.

### How much should happen offline?

Test uncapped progression alongside a 12- or 24-hour limit. A cap could become upgradeable, but it could also pressure players to check in every day. Keep earned items safe through weekends, illness and vacations. Decide what happens after a paid expedition ends before implementing offline settlement.

## 07. Builds and the world

Offer upgrades that change how players spend their time. Someone preparing for a boss might invest in defence. Another player might prefer collecting rare materials for crafting.

| Talent path | Early choices                           | Long-term appeal                        |
| ----------- | --------------------------------------- | --------------------------------------- |
| Warrior     | Health and attack                       | Boss damage and critical hits           |
| Explorer    | Shorter expeditions and extra materials | Rare loot and longer offline adventures |
| Artisan     | Lower crafting and upgrade costs        | Better gear and dismantling returns     |

### Permanent upgrades

An Adventurer’s Journal could grant 5% quest XP, a Merchant’s Pouch 10% quest gold and an Expedition Backpack more supply storage. Guild Training could improve combat XP. A Lucky Coin could occasionally add gold.

Cap combined quest bonuses to keep progression manageable. Put stronger effects into combat and exploration, where encounter difficulty can absorb them.

### A first route through the world

| Region            | Encounters                        | Boss                 |
| ----------------- | --------------------------------- | -------------------- |
| Greenvale Meadows | Slimes and wolves                 | The Thornback        |
| Whispering Woods  | Sprites and corrupted treants     | The Hollow Warden    |
| Emberfall Mines   | Golems and cave beasts            | The Molten King      |
| Frostveil Peaks   | Ice spirits and frost wolves      | The Pale Huntress    |
| Sunken Ruins      | Drowned knights and sea creatures | The Abyssal Sentinel |
| Astral Citadel    | Celestial guardians               | The Fallen Star      |

Give each region materials, equipment, collectibles and a piece of local history. A boss marks the end of a region and opens the next destination.

> When a boss wins, give players several ways forward. They can change talents, craft gear, earn upgrade gold or let the adventurer train. Avoid a mandatory real-world task count.

## 08. Motivation without pressure

Let players define a sustainable rhythm. A four-day weekly goal can be met on Monday, Tuesday, Thursday and Friday. Wednesday stays a rest day and the weekend is free.

### Optional objectives

| Rhythm | Example objective                         | Possible reward                     |
| ------ | ----------------------------------------- | ----------------------------------- |
| Daily  | Finish the first quest of the day         | Small chest                         |
| Daily  | Finish three quests                       | 50 bonus gold                       |
| Daily  | Complete a focus session or planned quest | Temporary buff or crafting material |
| Weekly | Complete quests on three days             | Expedition chest                    |
| Weekly | Finish ten quests                         | Rare materials                      |
| Weekly | Reach a milestone or personal goal        | Cosmetic progress or Adventurer XP  |

Show only a few objectives at once. Preserve lifetime milestones at 10, 50, 100 and 365 productive days. Missing a day never erases the record.

### Personal skills

Let players associate a quest with Programming, Drawing, Game Development, Fitness, Cooking or a skill they create. A Small gesture-drawing session could grant 75 Adventurer XP, 40 gold, one supply and 30 Drawing XP.

Skill levels record activity. They cannot measure artistic ability or professional competence. Keep them independent of combat strength so players can choose skills honestly.

### Teams and guilds

A team could build a guild hall, unlock decorations, fund expeditions and challenge a weekly boss together. Each player keeps their own character. Shared milestones give the team something to celebrate.

> Never turn character level into a workplace performance score. Avoid individual task leaderboards, comparisons of story points and prizes for logging the most hours.

## 09. Keeping rewards trustworthy

The backend owns validation and reward calculations. The frontend sends the player’s planning choices, displays a preview and reports the server’s result. The player never submits an amount of XP to award.

| Proposed record             | Responsibility                                                  |
| --------------------------- | --------------------------------------------------------------- |
| Quest                       | Current task details, optional EffortPoints and completion time |
| QuestCompletion             | Historical completion of a quest or recurring occurrence        |
| Player                      | Character levels, progression and resource balances             |
| RewardTransaction           | Actual amounts granted and the event that earned them           |
| Adventure                   | Selected activity and the last processed interval               |
| Equipment / PlayerEquipment | Gear definitions and individual ownership                       |
| PlayerSkill                 | Personal activity progression                                   |

### Safe completion after accounts exist

1. Check who owns the quest, validate the transition and look up any previous grant.
2. Calculate the base reward and eligible modifiers on the server.
3. Save completion, grant and balance changes together in one database transaction. Enforce a unique grant per quest or occurrence so simultaneous requests cannot pay twice.
4. Return the persisted result. Refresh the board and player balance, and show feedback only for a new grant.

### Historical amounts stay fixed

A quest that paid 150 XP and 75 gold keeps those amounts even if a balance update lowers its preview to 125 XP and 60 gold. Later talents, edits, archiving or deletion must leave the grant intact. Use reward history for lifetime earnings. Summing currently completed quests would erase earlier accomplishments.

### Watch for abuse before adding limits

If excessive splitting becomes common, test a daily rate of 100% on the first 1,000 base XP, 75% on the next 1,000, 50% on the next 2,000 and 25% beyond 4,000. Apply each rate only to its band. This is a fallback experiment. Test busy days and imports before adopting it.

## 10. Development roadmap

Build the planning experience first. Delay real payouts until each reward has an identified player. These release targets describe a possible sequence and can change as the project evolves.

| Target  | Scope                                                                                                                                                                     |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| v0.5.0  | Quest management. Status, priority, due dates and deadline indicators are in place. Add effort, completion tracking, previews, updated statistics, filtering and sorting. |
| v0.6.0  | Kanban board, drag and drop, search, grouping and organization.                                                                                                           |
| v0.7.0  | Accounts, profiles, authentication, protected endpoints, preferences and quest ownership.                                                                                 |
| v0.8.0  | Player creation, persistent Adventurer XP, levels, gold, reward transactions, notifications and character overview.                                                       |
| v0.9.0  | Idle combat, attributes, monsters, Combat XP, offline progress and a first region with a boss.                                                                            |
| v0.10.0 | Equipment, inventory, shop, upgrades, expedition supplies and more regions.                                                                                               |
| Later   | Talents, personal skills, focus sessions, achievements, recurring quests, crafting, companions, guilds and cooperative encounters.                                        |

### First PR / feat/quest-effort

Branch from dev. Add nullable integer EffortPoints. Preserve existing XpReward values during migration. A stored 100 XP has no reliable conversion to effort. Validate null or one of 1, 2, 3, 5, 8, 13 and 21. Update request DTOs, endpoints, reward previews, both forms, quest displays and statistics before retiring manual XP.

### Second PR / feat/quest-completion

Bring the prepared branch up to date with dev after the first merge. Add a nullable CompletedAt timestamp and update the existing status endpoint. Define reopening and archive behaviour. Keep current completion time separate from future reward eligibility.

### Verification before release

Introduce automated tests and CI early. Check empty and existing databases, invalid effort, unestimated quests, reopening and archiving. Once payouts exist, test double-clicks, concurrent requests, later edits, deletion and balance changes. Verify that replaying an offline interval pays nothing twice.

## 11. Future Development Tooling

### Developer Tools — Effects Lab

An internal visual effects editor for designing, previewing and configuring reusable animations and particle systems.

- [ ] Configurable particle generation and animation
- [ ] Interactive particle editor
- [ ] Bézier curve editor
- [ ] Effect presets and configuration export
- [ ] Performance and reduced-motion previews
- [ ] Optional administrator integration after authentication

> The first playable milestone is a useful board with honest estimates. A player should be able to finish a quest, understand its reward and return to work without opening the game.
