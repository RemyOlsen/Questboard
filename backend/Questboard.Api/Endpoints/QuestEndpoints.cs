using Microsoft.EntityFrameworkCore;
using Questboard.Api.Data;
using Questboard.Api.DTOs;
using Questboard.Api.Models;
using Questboard.Api.Rules;
using Questboard.Api.Mappers;

namespace Questboard.Api.Endpoints;

// NTS: Static class cannot be instantiated. Belongs to the class
public static class QuestEndpoints
{
  // NTS: `this` tells C# that we're defining an extension method for the WebApplication type
  //      Allows us to write `app.MapQUestEndpoints();`
  //      instead of: `QuestEndpoints.MapQuestEndpoints(app);`
  public static void MapQuestEndpoints(this WebApplication app)
  {
    var group = app.MapGroup("/api/quests");


    // CREATE: POST to the databse
    group.MapPost("", async (CreateQuestDto request, AppDbContext db) =>
    {
      if (string.IsNullOrWhiteSpace(request.Title))
      {
        Console.WriteLine($"Error: Quest Title is required");
        return Results.BadRequest("Quest Title is required");
      }

      if (request.XpReward <= 0)
      {
        Console.WriteLine($"Error: Xp Reward must be greater than zero.");
        return Results.BadRequest("Xp Reward must be greater than zero.");
      }

      if (!QuestEffortRules.IsValid(request.EffortPoints))
      {
        Console.WriteLine($"Error: Effort points must be 1, 2, 3, 5, 8, 13, 21 or null");
        return Results.BadRequest("Effort points must be 1, 2, 3, 5, 8, 13, 21 or null");
      }

      var quest = new Quest
      {
        Title = request.Title.Trim(),
        Description = request.Description?.Trim() ?? string.Empty,
        XpReward = request.XpReward,
        EffortPoints = request.EffortPoints
      };

      Console.WriteLine(quest);
      db.Quests.Add(quest);

      await db.SaveChangesAsync();

      return Results.Created($"/api/quests/{quest.Id}",
        QuestMapper.ToResponse(quest)
      );
    });
    
    // READ: GET fetches all the entries
    group.MapGet("", async (AppDbContext db) =>
    {
      var quests = await db.Quests.ToListAsync();

      var responses = quests
        .Select(QuestMapper.ToResponse)
        .ToList();

      return Results.Ok(responses);
    });

    // UPDATE: PUT endpoint
    group.MapPut("/{id:int}", async (
      int id,
      UpdateQuestDto request,
      AppDbContext db) =>
    {
      var quest = await db.Quests.FindAsync(id);

      if (quest is null)
      {
        Console.WriteLine("Error: Quest not found.");
        return Results.NotFound("Quest not found.");
      }

      if (string.IsNullOrWhiteSpace(request.Title))
      {
        Console.WriteLine("Error: Quest title is required.");
        return Results.BadRequest("Quest title is required.");
      }


      if (request.XpReward <= 0)
      {
        Console.WriteLine("Error: XpReward must be greater than zero.");
        return Results.BadRequest("XpReward must be greater than zero.");
      }
      
      if (!QuestEffortRules.IsValid(request.EffortPoints))
      {
        Console.WriteLine($"Error: Effort points must be 1, 2, 3, 5, 8, 13, 21 or null");
        return Results.BadRequest("Effort points must be 1, 2, 3, 5, 8, 13, 21 or null");
      }

      quest.Title = request.Title.Trim();
      quest.Description = request.Description?.Trim() ?? string.Empty;
      quest.XpReward = request.XpReward;
      quest.EffortPoints = request.EffortPoints;

      await db.SaveChangesAsync();

      return Results.Ok(QuestMapper.ToResponse(quest));
    });

    // DELETE the entry
    group.MapDelete("/{id:int}", async (int id, AppDbContext db) =>
    {
      var quest = await db.Quests.FindAsync(id);

      if (quest is null)
      {
        Console.WriteLine("$Error: Quest not found.");
        return Results.NotFound("Quest not found.");
      }
      
      db.Quests.Remove(quest);
      
      await db.SaveChangesAsync();

      return Results.NoContent();
    });

    // PATCH: updates the status
    group.MapPatch("/{id:int}/status", async (
      int id,
      UpdateQuestStatusDto request,
      AppDbContext db) =>
    {
      if (request.Status is null || !Enum.IsDefined(request.Status.Value))
      {
        return Results.BadRequest("A valid quest status is required.");
      }

      var quest = await db.Quests.FindAsync(id);

      if(quest is null)
      {
        return Results.NotFound("Quest not found.");
      }

      quest.Status = request.Status.Value;

      await db.SaveChangesAsync();

      return Results.Ok(QuestMapper.ToResponse(quest));
    });


    // PATCH: updates the priority
    group.MapPatch("/{id:int}/priority", async (
      int id,
      UpdateQuestPriorityDto request,
      AppDbContext db) =>
    {
      if (request.Priority is null || !Enum.IsDefined(request.Priority.Value))
      {
        return Results.BadRequest("A valid priority is required.");
      }

      var quest = await db.Quests.FindAsync(id);

      if(quest is null)
      {
        return Results.NotFound("Quest not found");
      }

      quest.Priority = request.Priority.Value;

      await db.SaveChangesAsync();

      return Results.Ok(QuestMapper.ToResponse(quest));
    });


    // PATCH: updates the due-date
    group.MapPatch("/{id:int}/due-date", async (
      int id,
      UpdateQuestDueDateDto request,
      AppDbContext db) =>
    {      
      var quest = await db.Quests.FindAsync(id);

      if (quest is null)
      {
        return Results.NotFound("Quest not found");
      }

      quest.DueDate = request.DueDate;

      await db.SaveChangesAsync();

      return Results.Ok(QuestMapper.ToResponse(quest));
    });

    group.MapGet("/reward-preview", (int? effortPoints) =>
    {
      if (!QuestEffortRules.IsValid(effortPoints))
      {
        return Results.BadRequest("Invalid effort points.");
      }

      var rewardPreview = QuestRewardCalculator.Calculate(effortPoints);

      return Results.Ok(rewardPreview);
    });
  }
}

