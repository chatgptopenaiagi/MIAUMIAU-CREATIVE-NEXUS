namespace CreativeNexus.Concept;

public record CommandSpec(string Id, string InputSchema, int TimeoutSeconds, bool RequiresApproval);
