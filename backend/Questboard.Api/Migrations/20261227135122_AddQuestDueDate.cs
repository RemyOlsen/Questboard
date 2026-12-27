using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Questboard.Api.Migrations
{
    /// <inheritdoc />
    public partial class AddQuestDueDate : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateOnly>(
                name: "DueDate",
                table: "Quests",
                type: "date",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "DueDate",
                table: "Quests");
        }
    }
}
