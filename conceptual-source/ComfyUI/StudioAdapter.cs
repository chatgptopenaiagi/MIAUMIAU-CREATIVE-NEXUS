namespace CreativeNexus.Concept;

public sealed class StudioAdapter : ICreativeInstrument
{
    public Result Preview(CreativePlan plan) => new("SIMULATED", "preview", plan.Shot);

    public Result Simulate(Decision decision) => decision.Approved
        ? new("SIMULATED", "recorded", decision.Plan.Shot)
        : new("SIMULATED", "declined", "No take recorded");
}
