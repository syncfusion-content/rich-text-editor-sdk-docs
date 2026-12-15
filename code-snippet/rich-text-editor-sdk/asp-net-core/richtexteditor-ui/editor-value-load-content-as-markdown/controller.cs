public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.value = "## Release notes\n\nThe editor stores content as **Markdown**.";
        return View();
    }
}
