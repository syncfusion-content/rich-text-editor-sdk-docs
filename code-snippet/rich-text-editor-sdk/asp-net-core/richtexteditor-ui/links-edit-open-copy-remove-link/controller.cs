public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.quickToolbarSettingsLink = new string[] { "Open", "Edit", "Remove" };
        return View();
    }
}
