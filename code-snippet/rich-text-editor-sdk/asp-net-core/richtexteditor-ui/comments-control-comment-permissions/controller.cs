public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.commentSettingsUser = new { id = "u1", name = "Alex Morgan" };
        return View();
    }
}
