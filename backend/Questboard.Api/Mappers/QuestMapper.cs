using Questboard.Api.Models;
using Questboard.Api.DTOs;
using Questboard.Api.Rules;

namespace Questboard.Api.Mappers;


/*
 * NTS: A "Mapper" combines stored and calculated values into the response
 */
public static class QuestMapper
{
  public static QuestResponseDto ToResponse(Quest quest)
  {
    return new QuestResponseDto(
      Id: quest.Id,
      Title: quest.Title,
      Description: quest.Description,
      XpReward: quest.XpReward,
      EffortPoints: quest.EffortPoints,
      Status: quest.Status,
      Priority: quest.Priority,
      DueDate: quest.DueDate,
      RewardPreview: QuestRewardCalculator.Calculate(quest.EffortPoints)
    );
  }

}