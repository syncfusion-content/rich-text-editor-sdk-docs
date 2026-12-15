public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.imageSettingsAllowedTypes = new string[] { ".png", ".jpg" };
        ViewBag.imageSettingsDimension = new { width = 600, height = "auto", maxWidth = 800 };
        ViewBag.toolbarSettingsItems = new string[] { "Image" };
        return View();
    }
}
