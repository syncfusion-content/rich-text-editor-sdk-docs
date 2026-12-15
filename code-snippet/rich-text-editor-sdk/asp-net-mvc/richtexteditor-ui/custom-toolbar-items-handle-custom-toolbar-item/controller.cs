public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new object[] {
            "Bold",
            "Italic",
            "|",
            new {
                actionId = "insertSignature",
                tooltipText = "Insert signature",
                prefixIcon = "e-icons e-signature"
            }
        };
        return View();
    }
}
