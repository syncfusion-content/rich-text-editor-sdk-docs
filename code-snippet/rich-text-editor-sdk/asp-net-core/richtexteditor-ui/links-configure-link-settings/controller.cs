public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.linkSettingsAllowedProtocols = new string[] { "https", "mailto" };
        ViewBag.toolbarSettingsItems = new string[] { "Link" };
        return View();
    }
}
