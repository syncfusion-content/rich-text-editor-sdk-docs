public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.slashCommandSettingsItems = new string[] {
            "Paragraph",
            "Heading 1",
            "Heading 2",
            "BulletList",
            "NumberedList",
            "Table",
            "Image"
        };
        return View();
    }
}
