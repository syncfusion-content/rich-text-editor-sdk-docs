public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.pasteCleanupSettingsDeniedTags = new string[] { "iframe", "object", "embed" };
        ViewBag.pasteCleanupSettingsDeniedAttrs = new string[] { "style" };
        return View();
    }
}
