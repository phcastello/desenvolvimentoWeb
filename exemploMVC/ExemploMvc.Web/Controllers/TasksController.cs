using ExemploMvc.Web.Models;
using ExemploMvc.Web.Services;
using Microsoft.AspNetCore.Mvc;

namespace ExemploMvc.Web.Controllers;

[Route("tasks")]
public class TasksController : Controller
{
    private readonly TaskStore _taskStore;

    public TasksController(TaskStore taskStore)
    {
        _taskStore = taskStore;
    }

    [HttpGet("")]
    [HttpGet("/")]
    public IActionResult Index()
    {
        var model = new TaskPageViewModel
        {
            Tasks = _taskStore.GetAll()
        };

        return View(model);
    }

    [HttpPost("create")]
    [ValidateAntiForgeryToken]
    public IActionResult Create(TaskPageViewModel model)
    {
        model.Title = (model.Title ?? string.Empty).Trim();

        if (!ModelState.IsValid)
        {
            model.Tasks = _taskStore.GetAll();
            return View("Index", model);
        }

        _taskStore.Add(model.Title);
        return RedirectToAction(nameof(Index));
    }
}
