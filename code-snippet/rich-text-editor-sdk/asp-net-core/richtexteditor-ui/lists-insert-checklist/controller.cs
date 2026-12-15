public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "NumberFormatList", "BulletFormatList", "Checklist" };
        return View();
    }
}
