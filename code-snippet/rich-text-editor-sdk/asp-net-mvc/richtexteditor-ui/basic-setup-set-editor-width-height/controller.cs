public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.height = 400;
        return View();
    }
}
