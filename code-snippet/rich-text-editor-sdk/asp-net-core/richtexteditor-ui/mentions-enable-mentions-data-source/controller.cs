public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.mentionSettingsDataSource = new object[] {
            new { id = "u1", name = "Selma Rose", email = "selma@example.com" },
            new { id = "u2", name = "Maria Garcia", email = "maria@example.com" },
            new { id = "u3", name = "Robert Chen", email = "robert@example.com" }
        };
        ViewBag.mentionSettingsFields = new { text = "name", value = "id" };
        return View();
    }
}
