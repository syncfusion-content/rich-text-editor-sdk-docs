public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "Formats", "Bold", "|", "ClearFormat" };
        return View();
    }
}
