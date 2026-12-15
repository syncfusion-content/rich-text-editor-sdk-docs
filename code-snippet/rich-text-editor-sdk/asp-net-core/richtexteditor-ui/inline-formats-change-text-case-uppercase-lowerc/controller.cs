public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "UpperCase", "LowerCase" };
        return View();
    }
}
