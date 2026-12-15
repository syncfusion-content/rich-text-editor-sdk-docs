public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.versionHistorySettingsAutoSnapshot = new { debounceMs = 5000 };
        ViewBag.versionHistorySettingsRetention = new { enable = true, maxCount = 50 };
        return View();
    }
}
