using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GeographyGame.Migrations
{
    /// <inheritdoc />
    public partial class AddFriends : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "FriendCode",
                table: "Accounts",
                type: "nvarchar(16)",
                maxLength: 16,
                nullable: true);

            migrationBuilder.CreateTable(
                name: "Friends",
                columns: table => new
                {
                    UserId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    FriendId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Accepted = table.Column<bool>(type: "bit", nullable: false),
                    CreatedOn = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Friends", x => new { x.UserId, x.FriendId });
                });

            migrationBuilder.CreateIndex(
                name: "IX_Accounts_FriendCode",
                table: "Accounts",
                column: "FriendCode",
                unique: true,
                filter: "[FriendCode] IS NOT NULL");

            migrationBuilder.CreateIndex(
                name: "IX_Friends_FriendId_Accepted",
                table: "Friends",
                columns: new[] { "FriendId", "Accepted" });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Friends");

            migrationBuilder.DropIndex(
                name: "IX_Accounts_FriendCode",
                table: "Accounts");

            migrationBuilder.DropColumn(
                name: "FriendCode",
                table: "Accounts");
        }
    }
}
