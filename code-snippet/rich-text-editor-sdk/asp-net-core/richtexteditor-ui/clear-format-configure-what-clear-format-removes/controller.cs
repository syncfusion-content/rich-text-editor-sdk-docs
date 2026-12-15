public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "Formats", "Bold", "|", "ClearFormat" };
        return View();
    }
}
