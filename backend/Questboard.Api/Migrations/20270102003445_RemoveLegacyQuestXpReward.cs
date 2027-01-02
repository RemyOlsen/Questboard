using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Questboard.Api.Migrations
{
    /// <inheritdoc />
    public partial class RemoveLegacyQuestXpReward : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "XpReward",
                table: "Quests");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "XpReward",
                table: "Quests",
                type: "integer",
                nullable: false,
                defaultValue: 0);
        }
    }
}
