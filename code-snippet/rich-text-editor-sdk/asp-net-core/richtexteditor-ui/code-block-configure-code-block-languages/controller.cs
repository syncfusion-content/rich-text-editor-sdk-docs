public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.codeBlockSettingsLanguages = new object[] {
            new { language = "plaintext", label = "Plain text" },
            new { language = "typescript", label = "TypeScript" },
            new { language = "json", label = "JSON" }
        };
        ViewBag.toolbarSettingsItems = new string[] { "CodeBlock" };
        return View();
    }
}
