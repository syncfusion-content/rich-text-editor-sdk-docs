public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "Formats", "|", "Callout" };
        return View();
    }
}
