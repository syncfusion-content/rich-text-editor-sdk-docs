public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "NumberFormatList", "BulletFormatList" };
        return View();
    }
}
