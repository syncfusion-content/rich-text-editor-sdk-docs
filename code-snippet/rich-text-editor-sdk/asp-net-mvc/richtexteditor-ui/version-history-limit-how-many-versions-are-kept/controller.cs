public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.versionHistorySettingsAutoSnapshot = new { debounceMs = 5000 };
        ViewBag.versionHistorySettingsRetention = new { enable = true, maxCount = 50 };
        return View();
    }
}
