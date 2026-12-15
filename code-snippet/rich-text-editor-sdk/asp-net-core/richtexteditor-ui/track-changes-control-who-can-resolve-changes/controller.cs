public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.trackChangesSettingsUser = new { id = "u1", name = "Alex Morgan" };
        return View();
    }
}
