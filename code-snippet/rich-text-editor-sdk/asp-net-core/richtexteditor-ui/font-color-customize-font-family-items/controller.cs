public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.fontFamilyItems = new object[] {
            new { text = "Default", value = "Default" },
            new { text = "Segoe UI", value = "Segoe UI" },
            new { text = "Roboto", value = "Roboto" },
            new { text = "Georgia", value = "Georgia" }
        };
        ViewBag.toolbarSettingsItems = new string[] { "FontName" };
        return View();
    }
}
