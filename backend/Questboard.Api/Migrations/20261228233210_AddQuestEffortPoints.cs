using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Questboard.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddQuestEffortPoints : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "EffortPoints",
                table: "Quests",
                type: "integer",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "EffortPoints",
                table: "Quests");
        }
    }
}
