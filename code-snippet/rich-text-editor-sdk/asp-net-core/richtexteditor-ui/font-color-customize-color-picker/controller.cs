public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.fontColorPreset = new {
            Brand = new string[] {
                "#1D4ED8",
                "#0F766E",
                "#B45309",
                "#BE123C",
                "#111827",
                "#6B7280",
                "#FFFFFF",
                "#000000"
            }
        };
        ViewBag.toolbarSettingsItems = new string[] { "FontColor", "BackgroundColor" };
        return View();
    }
}
