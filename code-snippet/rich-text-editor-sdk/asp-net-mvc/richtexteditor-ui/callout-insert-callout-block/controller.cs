public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "Formats", "|", "Callout" };
        return View();
    }
}
