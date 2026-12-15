public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.linkSettingsAllowedProtocols = new string[] { "https" };
        return View();
    }
}
