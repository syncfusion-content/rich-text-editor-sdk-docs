public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.counterSettingsCharacters = new { limit = 500, autoTrim = true };
        ViewBag.counterSettingsWords = new { limit = 100 };
        return View();
    }
}
