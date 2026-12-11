public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.trackChangesSettingsUser = new { id = "u1", name = "Alex Morgan" };
        return View();
    }
}
