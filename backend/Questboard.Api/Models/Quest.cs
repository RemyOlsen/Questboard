using Questboard.Api.Enums;

namespace Questboard.Api.Models;

public class Quest
{
  public int Id { get; set; }
  public string Title { get; set; } = string.Empty;
  public string Description { get; set; } = string.Empty;
  public int XpReward { get; set; }
  public int? EffortPoints { get; set; }

  public QuestStatus Status { get; set;} = QuestStatus.Todo;
  public QuestPriority Priority {get; set;} = QuestPriority.Medium;
  public DateOnly? DueDate { get; set; }
}