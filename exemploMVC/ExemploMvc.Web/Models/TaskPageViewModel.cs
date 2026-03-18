using System.ComponentModel.DataAnnotations;

namespace ExemploMvc.Web.Models;

public class TaskPageViewModel
{
    [Required(ErrorMessage = "O título é obrigatório.")]
    [Display(Name = "Título")]
    public string Title { get; set; } = string.Empty;

    public IReadOnlyList<string> Tasks { get; set; } = Array.Empty<string>();
}
