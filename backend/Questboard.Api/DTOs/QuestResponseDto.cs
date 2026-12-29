using Questboard.Api.Enums;
using Questboard.Api.Models;

namespace Questboard.Api.DTOs;

public record QuestResponseDto(
  int Id,
  string Title,
  string Description,
  int XpReward,
  int? EffortPoints,
  QuestStatus Status,
  QuestPriority Priority,
  DateOnly? DueDate,
  QuestRewardPreview RewardPreview
);