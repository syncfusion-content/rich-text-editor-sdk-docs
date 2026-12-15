public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.pasteCleanupSettingsDeniedTags = new string[] { "iframe", "object", "form" };
        ViewBag.pasteCleanupSettingsDeniedAttrs = new string[] { "class", "id", "title" };
        return View();
    }
}
