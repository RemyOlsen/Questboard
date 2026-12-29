namespace Questboard.Api.Rules;

public static class QuestEffortRules
{
  public static bool IsValid(int? effortPoints)
  {
    return effortPoints is
      null or 1 or 2 or 3 or 5 or 8 or 13 or 21;
  }
}