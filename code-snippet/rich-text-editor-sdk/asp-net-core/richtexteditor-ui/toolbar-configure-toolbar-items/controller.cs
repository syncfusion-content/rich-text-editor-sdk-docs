public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] {
            "Undo",
            "Redo",
            "|",
            "Bold",
            "Italic",
            "Underline",
            "|",
            "Formats",
            "FontName",
            "FontSize",
            "|",
            "NumberFormatList",
            "BulletFormatList",
            "|",
            "Link",
            "Image",
            "Table"
        };
        return View();
    }
}
