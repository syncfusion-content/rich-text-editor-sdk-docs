public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.lineHeightItems = new object[] {
            new { text = "Default", value = "Default" },
            new { text = "Single", value = "1" },
            new { text = "Relaxed", value = "1.6" },
            new { text = "Double", value = "2" }
        };
        ViewBag.toolbarSettingsItems = new string[] { "LineHeight" };
        return View();
    }
}
