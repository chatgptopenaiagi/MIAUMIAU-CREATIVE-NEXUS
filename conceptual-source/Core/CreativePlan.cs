namespace CreativeNexus.Concept;

public record CreativePlan(string Shot, string Quantization, int Seconds, int Seed);
public record Decision(CreativePlan Plan, bool Approved);
public record Result(string Mode, string Status, string Detail);
public interface ICreativeInstrument
{
    Result Preview(CreativePlan plan);
    Result Simulate(Decision decision);
}
