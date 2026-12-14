namespace GeographyGame.Database;

public static class Utilities
{
    public static string ToTinyUuid(this Guid guid) =>
        Convert.ToBase64String(guid.ToByteArray())[0..^2].Replace('+', '-').Replace('/', '_');

    public static Guid FromTinyUuid(this string guid) =>
        new(Convert.FromBase64String((guid + "==").Replace('-', '+').Replace('_', '/')));

    public static bool TryFromTinyUuid(this string value, out Guid guid)
    {
        guid = default;

        var buffer = new byte[16];
        if (value.Length != 22
            || !Convert.TryFromBase64String((value + "==").Replace('-', '+').Replace('_', '/'), buffer, out var written)
            || written != 16)
        {
            return false;
        }

        guid = new Guid(buffer);
        return true;
    }
}
