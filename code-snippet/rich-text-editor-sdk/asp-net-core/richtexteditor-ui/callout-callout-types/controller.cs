public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "CalloutInfo", "CalloutWarning", "CalloutNote" };
        return View();
    }
}
