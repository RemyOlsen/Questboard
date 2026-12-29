namespace Questboard.Api.DTOs;

public record UpdateQuestDto(
  string Title,
  string Description,
  int XpReward,
  int? EffortPoints = null
);