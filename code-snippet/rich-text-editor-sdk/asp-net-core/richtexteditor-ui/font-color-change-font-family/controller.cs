public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "FontName", "FontSize", "|", "Bold", "Italic" };
        return View();
    }
}
