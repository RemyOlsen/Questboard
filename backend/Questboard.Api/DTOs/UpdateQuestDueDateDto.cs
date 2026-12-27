using System.Text.Json.Serialization;

namespace Questboard.Api.DTOs;

/*
 *  NTS:  [JsonRequired] - Requires the property to exist in incoming JSON
 *        property: - Applies the attribute to the generated record property
 *        DateOnly? - `?` Allows the property's value to be null 
 *        DueDate   - Name of the property
 */
public record UpdateQuestDueDateDto(
  [property: JsonRequired] DateOnly? DueDate
);