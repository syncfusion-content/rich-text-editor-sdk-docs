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
            "FontName",
            "FontSize",
            "FontColor",
            "BackgroundColor",
            "|",
            "Formats",
            "Alignment",
            "NumberFormatList",
            "BulletFormatList",
            "|",
            "Link",
            "Image",
            "Video",
            "Table",
            "CodeBlock",
            "|",
            "FindReplace",
            "SourceCode",
            "FullScreen"
        };
        return View();
    }
}
