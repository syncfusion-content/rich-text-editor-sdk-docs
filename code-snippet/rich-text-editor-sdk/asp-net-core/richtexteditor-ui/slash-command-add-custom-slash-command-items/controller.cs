public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.slashCommandSettingsItems = new object[] {
            "Paragraph",
            "Heading 1",
            "BulletList",
            new {
                text = "Signature",
                command = "signature",
                iconCss = "e-icons e-signature",
                type = "Custom",
                description = "Insert your signature"
            }
        };
        return View();
    }
}
