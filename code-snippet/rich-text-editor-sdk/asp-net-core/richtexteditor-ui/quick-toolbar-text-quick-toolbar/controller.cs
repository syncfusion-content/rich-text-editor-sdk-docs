public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.quickToolbarSettingsText = new string[] { "Bold", "Italic", "Underline", "|", "Formats", "Link" };
        return View();
    }
}
