public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.counterSettingsWords = new { enable = false };
        return View();
    }
}
