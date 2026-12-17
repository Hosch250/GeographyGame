using GeographyGame.Games;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.EntityFrameworkCore;
using System.Text.Json;

namespace GeographyGame;

/// <summary>Turns expected failures (broken rules, unknown games, concurrent moves) into 4xx problem details.</summary>
internal sealed class GameExceptionHandler(IProblemDetailsService problemDetailsService) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext httpContext, Exception exception, CancellationToken cancellationToken)
    {
        (int Status, string Title, string? Detail)? problem = exception switch
        {
            GameRuleException => (StatusCodes.Status400BadRequest, "Invalid move", exception.Message),
            JsonException => (StatusCodes.Status400BadRequest, "Invalid request body", exception.Message),
            // a body that doesn't bind to the endpoint's parameters, e.g. an unknown enum name
            BadHttpRequestException bad => (bad.StatusCode, "Invalid request", exception.Message),
            GameNotFoundException => (StatusCodes.Status404NotFound, "Game not found", exception.Message),
            DbUpdateConcurrencyException => (StatusCodes.Status409Conflict, "Game changed", "Another move was made at the same time; refresh and try again."),
            _ => null
        };

        if (problem is not { } p)
        {
            return false;
        }

        httpContext.Response.StatusCode = p.Status;
        return await problemDetailsService.TryWriteAsync(new ProblemDetailsContext
        {
            HttpContext = httpContext,
            Exception = exception,
            ProblemDetails = { Status = p.Status, Title = p.Title, Detail = p.Detail }
        });
    }
}
