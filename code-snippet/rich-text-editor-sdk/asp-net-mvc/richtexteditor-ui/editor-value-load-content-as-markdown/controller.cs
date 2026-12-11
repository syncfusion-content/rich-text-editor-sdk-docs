public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.value = "## Release notes\n\nThe editor stores content as **Markdown**.";
        return View();
    }
}
