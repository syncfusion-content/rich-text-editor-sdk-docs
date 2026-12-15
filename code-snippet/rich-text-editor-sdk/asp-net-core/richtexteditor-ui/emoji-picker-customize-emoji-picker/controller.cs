public class HomeController : Controller
{
    public IActionResult Index()
    {
        ViewBag.emojiSettingsItems = new object[] {
            new {
                value = "👍",
                name = "Thumbs up",
                keywords = new string[] { "approve", "ok" },
                groupBy = "Reactions"
            },
            new {
                value = "❤️",
                name = "Heart",
                keywords = new string[] { "love" },
                groupBy = "Reactions"
            },
            new {
                value = "✅",
                name = "Done",
                keywords = new string[] { "check", "complete" },
                groupBy = "Status"
            }
        };
        ViewBag.toolbarSettingsItems = new string[] { "EmojiPicker" };
        return View();
    }
}
