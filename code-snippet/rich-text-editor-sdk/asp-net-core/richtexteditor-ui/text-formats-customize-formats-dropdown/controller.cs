public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.formatItems = new object[] {
            new { id = "Paragraph", text = "Body text", command = "paragraph" },
            new { id = "Heading 1", text = "Title", command = "heading1" },
            new { id = "Heading 2", text = "Section", command = "heading2" }
        };
        ViewBag.toolbarSettingsItems = new string[] { "Formats" };
        return View();
    }
}
