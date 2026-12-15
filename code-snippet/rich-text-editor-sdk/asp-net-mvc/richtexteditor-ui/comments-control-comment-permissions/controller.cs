public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.commentSettingsUser = new { id = "u1", name = "Alex Morgan" };
        return View();
    }
}
