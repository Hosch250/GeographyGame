using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GeographyGame.Migrations
{
    /// <inheritdoc />
    public partial class AddLastActiveOn : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "LastActiveOn",
                table: "Games",
                type: "datetime2",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

            migrationBuilder.Sql("UPDATE g SET LastActiveOn = e.LastEvent FROM Games g CROSS APPLY (SELECT MAX(CreatedOn) AS LastEvent FROM Event WHERE Event.GameId = g.Id) e WHERE e.LastEvent IS NOT NULL;");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "LastActiveOn",
                table: "Games");
        }
    }
}
