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
      quest.Id,
      quest.Title,
      quest.Description,
      quest.XpReward,
      quest.EffortPoints,
      quest.Status,
      quest.Priority,
      quest.DueDate,
      QuestRewardCalculator.Calculate(quest.EffortPoints)
    );
  }

}