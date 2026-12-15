public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.counterSettingsWords = new { enable = false };
        return View();
    }
}
