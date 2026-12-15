public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.linkSettingsAllowedProtocols = new string[] { "https" };
        return View();
    }
}
