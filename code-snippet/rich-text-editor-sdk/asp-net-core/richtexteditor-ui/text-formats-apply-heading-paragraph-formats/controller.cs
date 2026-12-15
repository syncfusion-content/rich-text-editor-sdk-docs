public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "Formats", "|", "Heading 1", "Heading 2", "Paragraph" };
        return View();
    }
}
