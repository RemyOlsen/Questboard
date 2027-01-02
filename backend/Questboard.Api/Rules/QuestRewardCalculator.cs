using Questboard.Api.Models;

namespace Questboard.Api.Rules;

public static class QuestRewardCalculator
{
  public static QuestRewardPreview Calculate(int? effortPoints)
  {
    return effortPoints switch
    {
      null or 1 => new(50, 25, 1),
      2 => new(75, 40, 1),
      3 => new(100, 50, 2),
      5 => new(150, 75, 3),
      8 => new(200, 100, 4),
      13 => new(275, 140, 5),
      21 => new(350, 175, 6),
      _ => throw new ArgumentOutOfRangeException(
        nameof(effortPoints),
        effortPoints,
        "Unsupported effort points."
      )
    };
  }
}