public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "Formats", "|", "Heading 1", "Heading 2", "Paragraph" };
        return View();
    }
}
