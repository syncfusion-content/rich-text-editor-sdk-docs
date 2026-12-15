public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.value = "<h2>Release notes</h2><p>The editor stores content as <strong>HTML</strong>.</p>";
        return View();
    }
}
