using GeographyGame.Games;
namespace GeographyGame.Bots;
public static class Trace
{
    public static bool On;
    public static void Log(string s) { if (On) Console.WriteLine(s); }
}
