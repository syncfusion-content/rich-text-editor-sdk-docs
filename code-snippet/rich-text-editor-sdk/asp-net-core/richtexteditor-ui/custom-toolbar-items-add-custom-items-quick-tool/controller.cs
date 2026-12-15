public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.quickToolbarSettingsLink = new object[] {
            "Open",
            "Edit",
            "Remove",
            "|",
            new { actionId = "shareLink", tooltipText = "Share link", prefixIcon = "e-icons e-share" }
        };
        return View();
    }
}
