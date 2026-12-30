namespace GeographyGame.Client.World.Holidays;

/// <summary>
/// The moon's phases, for the festivals on the Hindu and Buddhist lunar calendars, which .NET doesn't have.
/// Meeus, Astronomical Algorithms, ch. 49, with the main periodic terms: good to a few minutes, plenty for a date.
/// </summary>
public static class Moon {
  private const double JdUnix = 2440587.5;

  /// <summary>The instant of new moon number k after January 2000, or the full moon with k + 0.5.</summary>
  public static DateTime Phase(double k) {
    var full = k % 1 != 0;
    var T = k / 1236.85;
    var E = 1 - 0.002516 * T - 0.0000074 * T * T;
    var M = Rad(2.5534 + 29.1053567 * k - 0.0000014 * T * T);
    var Mp = Rad(201.5643 + 385.81693528 * k + 0.0107582 * T * T);
    var F = Rad(160.7108 + 390.67050284 * k - 0.0016118 * T * T);
    var Om = Rad(124.7746 - 1.56375588 * k + 0.0020672 * T * T);
    var day = 2451550.09766 + 29.530588861 * k + 0.00015437 * T * T;
    var (a, b) = full ? (-0.40614, 0.17302) : (-0.4072, 0.17241);
    day +=
      a * Math.Sin(Mp) +
      b * E * Math.Sin(M) +
      (full ? 0.01614 : 0.01608) * Math.Sin(2 * Mp) +
      (full ? 0.01043 : 0.01039) * Math.Sin(2 * F) +
      (full ? 0.00734 : 0.00739) * E * Math.Sin(Mp - M) -
      0.00514 * E * Math.Sin(Mp + M) +
      0.00208 * E * E * Math.Sin(2 * M) -
      0.00111 * Math.Sin(Mp - 2 * F) -
      0.00057 * Math.Sin(Mp + 2 * F) +
      0.00056 * E * Math.Sin(2 * Mp + M) -
      0.00042 * Math.Sin(3 * Mp) +
      0.00042 * E * Math.Sin(M + 2 * F) +
      0.00038 * E * Math.Sin(M - 2 * F) -
      0.00024 * E * Math.Sin(2 * Mp - M) -
      0.00017 * Math.Sin(Om);
    return FromJulian(day);
  }

  /// <summary>The number of the first new moon on or after this instant.</summary>
  public static int NewFrom(DateTime t) {
    var k = Num.Floor(((t - DateTime.UnixEpoch).TotalDays + JdUnix - 2451550.09766) / 29.530588861) - 1;
    while (Phase(k) < t) k++;
    return k;
  }

  /// <summary>The instant of a Julian day number.</summary>
  public static DateTime FromJulian(double day) => DateTime.UnixEpoch.AddDays(day - JdUnix);

  private static double Rad(double degrees) => degrees * Math.PI / 180;
}
