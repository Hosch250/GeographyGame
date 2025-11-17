var builder = DistributedApplication.CreateBuilder(args);

builder.AddProject<Projects.GeographyGame>("geographygame");

builder.Build().Run();
