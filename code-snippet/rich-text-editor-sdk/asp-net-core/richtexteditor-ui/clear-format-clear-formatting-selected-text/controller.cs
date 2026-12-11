public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "Bold", "Italic", "Underline", "|", "ClearFormat" };
        return View();
    }
}
