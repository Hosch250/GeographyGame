using System.Text.Json;
using System.Text.Json.Serialization;

namespace GeographyGame.Client.Api;

/// <summary>A point in the map files: [x, y].</summary>
internal sealed class PairConverter : JsonConverter<(double, double)> {
  public override (double, double) Read(ref Utf8JsonReader reader, Type type, JsonSerializerOptions options) {
    var numbers = JsonArrays.Numbers(ref reader);
    return (numbers[0], numbers[1]);
  }

  public override void Write(Utf8JsonWriter writer, (double, double) value, JsonSerializerOptions options) => throw new NotSupportedException();
}

/// <summary>A box in the map files: [x0, y0, x1, y1].</summary>
internal sealed class BoxConverter : JsonConverter<(double, double, double, double)> {
  public override (double, double, double, double) Read(ref Utf8JsonReader reader, Type type, JsonSerializerOptions options) {
    var numbers = JsonArrays.Numbers(ref reader);
    return (numbers[0], numbers[1], numbers[2], numbers[3]);
  }

  public override void Write(Utf8JsonWriter writer, (double, double, double, double) value, JsonSerializerOptions options) => throw new NotSupportedException();
}

/// <summary>Two linked places in a deck file: ["USA", "CAN"].</summary>
internal sealed class EdgeConverter : JsonConverter<(string, string)> {
  public override (string, string) Read(ref Utf8JsonReader reader, Type type, JsonSerializerOptions options) {
    reader.Read();
    var a = reader.GetString()!;
    reader.Read();
    var b = reader.GetString()!;
    reader.Read();
    return (a, b);
  }

  public override void Write(Utf8JsonWriter writer, (string, string) value, JsonSerializerOptions options) => throw new NotSupportedException();
}

internal static class JsonArrays {
  public static List<double> Numbers(ref Utf8JsonReader reader) {
    List<double> numbers = [];
    while (reader.Read() && reader.TokenType != JsonTokenType.EndArray) numbers.Add(reader.GetDouble());
    return numbers;
  }
}
