public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.versionHistorySettingsUser = new { id = "u1", name = "Alex Morgan" };
        ViewBag.toolbarSettingsItems = new string[] { "Bold", "Italic", "|", "VersionHistory" };
        return View();
    }
}
