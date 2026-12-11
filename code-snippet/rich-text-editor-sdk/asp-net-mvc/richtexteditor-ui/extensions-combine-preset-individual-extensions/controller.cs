public class HomeController : Controller
{
    public ActionResult Index()
    {
        ViewBag.toolbarSettingsItems = new string[] { "Bold", "Italic", "FontColor", "BackgroundColor", "|", "EmojiPicker" };
        return View();
    }
}
