using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Questboard.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddQuestPriority : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "Priority",
                table: "Quests",
                type: "integer",
                nullable: false,
                defaultValue: 1);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Priority",
                table: "Quests");
        }
    }
}
