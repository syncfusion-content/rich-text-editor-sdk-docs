public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.linkSettingsAllowedProtocols = new string[] { "https", "mailto" };
        ViewBag.toolbarSettingsItems = new string[] { "Link" };
        return View();
    }
}
