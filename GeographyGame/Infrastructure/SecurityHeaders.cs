namespace GeographyGame;

/// <summary>
/// Browser security headers on every response. The client loads nothing from other sites (its maps, flags and facts
/// are all served from here), so the content security policy allows this origin only. Styles may be inline: the SVG
/// drawings set style attributes. 'wasm-unsafe-eval' lets the browser compile the client's WebAssembly, and nothing else.
/// </summary>
public static class SecurityHeaders
{
    public const string ContentSecurityPolicy =
        "default-src 'self'; script-src 'self' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; " +
        "connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'";

    public static IApplicationBuilder UseSecurityHeaders(this IApplicationBuilder app) =>
        app.Use((context, next) =>
        {
            var headers = context.Response.Headers;
            headers.ContentSecurityPolicy = ContentSecurityPolicy;
            // frame-ancestors covers browsers that read the policy; this covers the ones that don't
            headers.XFrameOptions = "DENY";
            headers.XContentTypeOptions = "nosniff";
            headers["Referrer-Policy"] = "strict-origin-when-cross-origin";
            headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=(), payment=()";
            return next();
        });
}
