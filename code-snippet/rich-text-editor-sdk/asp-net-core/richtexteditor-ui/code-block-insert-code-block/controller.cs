public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.codeBlockSettingsLanguages = new object[] {
            new { language = "plaintext", label = "Plain text" },
            new { language = "c", label = "C" },
            new { language = "csharp", label = "C#" },
            new { language = "cpp", label = "C++" },
            new { language = "css", label = "CSS" },
            new { language = "diff", label = "Diff" },
            new { language = "html", label = "HTML" },
            new { language = "java", label = "Java" },
            new { language = "javascript", label = "JavaScript" },
            new { language = "php", label = "PHP" },
            new { language = "python", label = "Python" },
            new { language = "ruby", label = "Ruby" },
            new { language = "sql", label = "SQL" },
            new { language = "typescript", label = "TypeScript" },
            new { language = "xml", label = "XML" }
        };
        ViewBag.toolbarSettingsItems = new string[] { "Formats", "|", "CodeBlock" };
        return View();
    }
}
