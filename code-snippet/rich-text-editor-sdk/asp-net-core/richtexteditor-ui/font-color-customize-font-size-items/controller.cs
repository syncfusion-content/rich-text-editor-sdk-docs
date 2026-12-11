public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.fontSizeItems = new object[] {
            new { text = "Default", value = "Default" },
            new { text = "12", value = "12px" },
            new { text = "16", value = "16px" },
            new { text = "20", value = "20px" },
            new { text = "32", value = "32px" }
        };
        ViewBag.toolbarSettingsItems = new string[] { "FontSize" };
        return View();
    }
}
