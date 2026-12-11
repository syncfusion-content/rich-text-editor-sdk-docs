public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "NumberFormatList", "BulletFormatList", "Checklist" };
        return View();
    }
}
