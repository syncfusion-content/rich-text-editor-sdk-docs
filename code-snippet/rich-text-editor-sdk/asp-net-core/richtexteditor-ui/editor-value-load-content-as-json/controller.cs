public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.value = new {
            type = "document",
            schemaVersion = 1,
            attrs = new { },
            marks = new object[] { },
            children = new object[] {
                new {
                    type = "heading",
                    attrs = new { level = 2 },
                    children = new object[] { new { type = "text", text = "Release notes" } }
                },
                new {
                    type = "paragraph",
                    children = new object[] {
                        new { type = "text", text = "The editor stores content as a " },
                        new {
                            type = "text",
                            text = "JSON document",
                            marks = new object[] { new { type = "bold" } }
                        },
                        new { type = "text", text = "." }
                    }
                }
            }
        };
        return View();
    }
}
