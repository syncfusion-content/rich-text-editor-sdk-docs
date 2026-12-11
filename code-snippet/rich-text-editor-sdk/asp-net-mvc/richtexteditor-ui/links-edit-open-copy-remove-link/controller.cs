public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.quickToolbarSettingsLink = new string[] { "Open", "Edit", "Remove" };
        return View();
    }
}
