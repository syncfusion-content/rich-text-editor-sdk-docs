public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.commentSettingsUser = new { id = "u1", name = "Alex Morgan" };
        ViewBag.toolbarSettingsItems = new string[] { "Bold", "Italic", "|", "AddComment", "ViewComments" };
        return View();
    }
}
