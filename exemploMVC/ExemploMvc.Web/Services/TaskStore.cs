namespace ExemploMvc.Web.Services;

public class TaskStore
{
    private readonly List<string> _tasks = new();
    private readonly object _sync = new();

    public IReadOnlyList<string> GetAll()
    {
        lock (_sync)
        {
            return _tasks.ToList();
        }
    }

    public void Add(string title)
    {
        lock (_sync)
        {
            _tasks.Add(title);
        }
    }
}
