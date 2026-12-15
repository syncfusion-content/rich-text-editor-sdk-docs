public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.value = "<p>Sample content</p>";
        return View();
    }
}
