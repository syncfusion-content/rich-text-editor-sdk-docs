public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "FontColor", "BackgroundColor" };
        return View();
    }
}
