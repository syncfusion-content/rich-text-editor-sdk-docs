public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "LineHeight" };
        return View();
    }
}
