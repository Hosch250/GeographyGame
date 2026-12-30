using System.Text.Json;
using System.Text.Json.Serialization;
using System.Text.Json.Serialization.Metadata;

namespace GeographyGame.Client.Api;

/// <summary>Every type that a call can return. Projects that load on demand add their own.</summary>
public static class JsonTypes {
  private static readonly List<JsonSerializerOptions> Contexts = [OptionsFor(AppJson.Default)];

  public static void Add(JsonSerializerContext context) => Contexts.Add(OptionsFor(context));

  public static JsonTypeInfo<T> Find<T>() {
    foreach (var options in Contexts)
      if (options.TryGetTypeInfo(typeof(T), out var info)) return (JsonTypeInfo<T>)info;
    throw new NotSupportedException($"{typeof(T)} isn't in AppJson or PlayJson.");
  }

  // a property the server leaves out is null here, also when the page's code can count on it
  private static JsonSerializerOptions OptionsFor(JsonSerializerContext context) => new(context.Options) {
    TypeInfoResolver = context.WithAddedModifier(type => {
      foreach (var property in type.Properties) property.IsRequired = false;
    }),
  };
}
