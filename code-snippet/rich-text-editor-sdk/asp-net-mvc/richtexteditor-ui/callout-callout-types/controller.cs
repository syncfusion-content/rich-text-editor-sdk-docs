public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "CalloutInfo", "CalloutWarning", "CalloutNote" };
        return View();
    }
}
