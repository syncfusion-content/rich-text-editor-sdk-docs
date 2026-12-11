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
        ViewBag.mentionSettingsItemTemplate = "<div class=\"mention-item\"><span class=\"name\">${name}</span><span class=\"email\">${email}</span></div>";
        ViewBag.mentionSettingsNoRecordsTemplate = "<span>No matching team members</span>";
        return View();
    }
}
