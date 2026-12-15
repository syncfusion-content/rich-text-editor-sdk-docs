public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.trackChangesSettingsUser = new { id = "u1", name = "Alex Morgan", color = "#2563EB" };
        ViewBag.toolbarSettingsItems = new string[] { "Bold", "Italic", "|", "TrackChanges" };
        return View();
    }
}
