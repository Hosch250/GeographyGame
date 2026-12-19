namespace GeographyGame;

/// <summary>
/// Passwords and base words that top the lists of leaked passwords, plus the site's own name. A password is checked
/// against this list after <see cref="AccountValidation"/> strips the digits and symbols at its ends and undoes
/// look-alike swaps (0 for o, @ for a), so "P@ssw0rd123!" counts as "password".
/// </summary>
internal static class CommonPasswords
{
    public static readonly HashSet<string> Words = new(StringComparer.Ordinal)
    {
        // the classics
        "password", "passwort", "motdepasse", "contrasena", "senha", "pass", "letmein", "welcome", "welcomeback", "hello",
        "helloworld", "login", "admin", "administrator", "root", "user", "guest", "test", "testing", "default", "changeme",
        "secret", "access", "master", "trustno", "whatever", "nothing", "iloveyou", "iloveu", "loveme", "lovely",
        // keyboard rows
        "qwerty", "qwertz", "azerty", "qwertyuiop", "asdfgh", "asdfghjkl", "zxcvbn", "zxcvbnm", "qazwsx", "qwer", "asdf",
        // names and words people reach for
        "monkey", "dragon", "shadow", "sunshine", "princess", "superman", "batman", "spiderman", "starwars", "pokemon",
        "minecraft", "fortnite", "football", "baseball", "basketball", "soccer", "hockey", "liverpool", "arsenal", "chelsea",
        "manchester", "barcelona", "freedom", "computer", "internet", "michael", "jennifer", "jordan", "hunter", "ranger",
        "charlie", "thomas", "robert", "daniel", "andrew", "joshua", "ashley", "jessica", "maggie", "buster", "tigger",
        "cookie", "pepper", "ginger", "cheese", "chocolate", "banana", "orange", "purple", "silver", "golden", "diamond",
        "flower", "summer", "winter", "spring", "autumn", "angel", "killer", "matrix", "mustang", "samsung", "google",
        "apple", "blink", "abc", "abcdef", "abcdefg",
        // the site
        "geography", "geographygame", "geogames", "geogame",
    };
}
