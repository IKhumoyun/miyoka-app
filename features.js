// Every feature of Miyoka, once. The page counts these lines, so the number is always true.
// `page` names the notch page a group is about (NotchViewModel.Tab); scripts/check-website.py makes sure
// none is missing. Add a line here whenever the app learns something new.
// Where the two apps differ it is [on the Mac, on Windows]; one alone is only on the Mac.
window.FEATURES = [
  { name: "Shelf", page: "shelf", about: "A place for files on their way somewhere.", items: [
    "Drop files, images, links or text on the notch", "Drag them out later, one by one or all at once", ["Hold Option to move instead of copy"], ["Send with AirDrop", "Share them through Windows"],
    ["Combine PDFs and images into one PDF"], "Zip a selection", "Group files that belong together", "Pin files so they stay", ["Preview with Quick Look", "Look inside with the space bar"],
    ["Collect new screenshots and screen recordings by itself", "Collect new screenshots by itself"]] },
  { name: "Now playing", page: "media", about: "Whatever is playing, with controls.", items: [
    ["Works with Apple Music, Spotify and YouTube", "Works with Spotify, YouTube in a browser and most players"], "Artwork and moving bars beside the closed notch", "Full player with seeking and volume", "Lyrics that follow the song, line by line", "A banner when the track changes", "Choose the speakers or headphones",
    ["Like songs on Spotify"], "Steps aside while you watch the video"] },
  { name: "Dashboard", page: "dashboard", about: "Your day on one page.", items: [
    ["16 kinds of widgets, up to eight at a time", "15 kinds of widgets, up to eight at a time"], "Profiles for work, home and focus", "Weather for your city", ["Next events from Calendar"], "A greeting with your name", "A new quote every day", "Launch your favourite apps", "See how much of the working day is left"] },
  { name: "Clipboard", page: "clipboard", about: "Everything you copied lately.", items: ["Text, links and images", "Search the history", "Pin what you reuse", "Leaves out passwords that apps mark as private"] },
  { name: "Timer", page: "timer", about: "Focus, breaks and laps.", items: ["Timer you set by typing or scrolling", "Pomodoro with short and long breaks", "Countdown beside the closed notch", "Stopwatch with laps", ["A sound and a notification at the end", "A sound and a message at the end"], "Comes back until you answer, if you miss the end"] },
  { name: "World clock", page: "world", about: "The time where your people are.", items: ["As many cities as you like", "Drag a ruler to see another hour everywhere", "Next sunrise or sunset"] },
  { name: "Currency", page: "currency", about: "One amount, many currencies.", items: ["Convert into several currencies at once", "Type sums, not only numbers", "Daily reference rates"] },
  { name: "Color picker", page: "color", about: "Any color on the screen.", items: ["Pick from anywhere", "Copy as HEX, RGB, HSL or SwiftUI", "Keeps the last 24 colors"] },
  { name: "Calculator", page: "calculator", about: "Sums without another window.", items: ["Keypad and keyboard", "Percentages and brackets", "Earlier results a click away"] },
  { name: "Countdown", page: "countdown", about: "Days until the big day.", items: ["Days, hours, minutes and seconds, ticking", "Birthdays that come back every year", "Counts up from days that have passed", "Your pet reminds you the day before and on the day"] },
  { name: "Teleprompter", page: "teleprompter", about: ["Read under the camera.", "Read at the top of the screen."], items: [["Drop a text, PDF or Word file", "Paste a text, or drop a text file"], "Lines that move up or down, the current one lit", ["Compact: one moving line under the camera", "Compact: one moving line at the top"], "Speed from 40 to 400 words a minute"] },
  { name: "Zen", page: "zen", about: "A minute to breathe.", items: ["Breathe with a circle for 1, 2 or 3 minutes", "A kind line to read with every breath"] },
  { name: "Darts", page: "darts", about: "Let off steam, softly.", items: ["Aim across, aim down, set the power", "Six characters with a name tag of your choice", "Your own photo on the board"] },
  { name: "Quick actions", page: "actions", about: "Small jobs, one click.", items: ["Light or dark mode", ["Keyboard light"], "Mute the microphone", ["Empty the Trash", "Empty the Recycle Bin"], "Eject all disks", "Show hidden files", "Hide desktop icons", "Lock the screen", "Turn off the display", "Start the screen saver"] },
  { name: "To-dos", page: "todo", about: "What is left to do.", items: ["A simple list of its own", ["Or one of your Reminders lists"], "Due dates, with a banner when one comes"] },
  { name: "Notes", page: "notes", about: "Open and type.", items: ["Notes that save themselves", "Bring back a note you deleted"] },
  { name: "Mirror", page: "mirror", about: "Check your hair before the call.", items: ["Camera preview, on only while you look", "Take a photo straight to the shelf"] },
  { name: "System stats", page: "stats", about: ["How your Mac is doing.", "How your PC is doing."], items: ["CPU, with the busiest apps", "GPU", "Memory and swap", ["Disk space, with a warning when it is nearly full", "Disk space, reading and writing"], "Network speed", ["Battery health, power and cycles", "Battery, and the time it has left"], "Two minutes of history in charts"] },
  { name: "Devices", page: "devices", about: "Everything on Bluetooth.", items: ["A card for each paired device", ["Batteries of AirPods, their case, mouse and keyboard", "Batteries of headphones, mouse and keyboard, when Windows knows them"]] },
  { name: "Sound", page: "sound", about: "Quiet browser, loud music.", items: ["A volume for every app", ["The Mac’s volume and output in one place", "The PC’s volume and output in one place"]] },
  { name: "Screen time", page: "screen", about: "Where the hours went.", items: ["Time in each app, by hour, day and week", ["Counted and kept only on your Mac", "Counted and kept only on your PC"]] },
  { name: "Claude Code", page: "claude", about: "For people who code with Claude.", items: ["See your sessions as they work", "Allow or deny a permission from the notch", "A banner when Claude is done or needs you"] },
  { name: "Pixel pet", page: "pet", about: "Someone small to look after.", items: ["A cat, a dog or a dino with a name", "Food, mood and energy", "Everywhere, only in its own tab, or off", ["Sleeps beside the camera until something happens", "Sleeps in the closed notch until something happens"], "Puts on headphones and nods along to your music", "Walks back and forth in the closed notch as often as you like, chases a ball and hunts a firefly", "Lightning strikes it when the charger comes, a bulb goes dark when it leaves", ["Brings you the banners: a meeting, a to-do, a low battery", "Brings you the banners: a timer, a to-do, a low battery"], "Waits on empty pages", "Treats for games, focus sessions, to-dos, Zen and typing", "Earns a scarf, a cap and a crown", "Dresses up for December and its birthday", "A scarf when the notch turns snowy", "Jump, faster and faster, with monsters to duck under", "2048", "Blocks", "Minesweeper"] },
  { name: "Typing practice", page: "typing", about: "Get faster, word by word.", items: ["Tests by time or by words", "Punctuation and numbers if you want them", "Speed, accuracy and a chart", "A best score for each test"] },
  { name: "Tools", page: "tools", about: "One icon for the rest.", items: ["Put any page behind one icon", "Show tools as tabs or tiles"] },
  { name: "The notch itself", about: "It fits the way you work.", items: [
    "A tour with Miyoka on the first launch, if you want one", "Pick your look in the welcome, and hear what it costs the battery", ["Says why before macOS asks for a permission"], 
    ["Opens on hover, click, swipe or a shortcut", "Opens on hover, click or a shortcut"], "Pages at the top, below or on the left", "Reorder pages, or hide them", "Swipe between pages with two fingers", "Pin it open", "Ten themes with moving pictures, from falling snow to a neon grid", "A light one on paper", "Glass background with a transparency slider", ["Works on every display"],
    "Banner when you plug in or run low", ["Banner when AirPods connect", "Banner when headphones connect"], ["Reminder before a meeting, with a Join button"], ["Volume and brightness in the notch", "The volume in the notch when it changes"], "Lock the keyboard to clean it", "Updates itself, unless you switch that off", "A list of what each version brought", "Send feedback or an idea on Telegram or GitHub", ["A crash report you can read and pass on, never sent by itself"], ["Reads well with VoiceOver"]] },
  { name: "Only on Windows", windows: true, about: "Made for a screen without a notch.", items: [
    "A notch drawn at the top of your screen", "Or an island that floats below the edge", "The closed island shows the time, the weather, a timer and more", "A thin line over your windows, so tabs stay free", "Glass that blurs what is behind it", "Shares files through Windows", "Installs without an administrator"] },
];
{
// The page shows its own system's. Without a page (the README of miyoka-app) it is the Mac's, with what only Windows has.
const os = window.OS, one = x => Array.isArray(x) ? x[os?.windows ? 1 : 0] : x;
window.FEATURES = window.FEATURES.filter(g => !g.windows || !os || os.windows).map(g => ({ ...g, about: one(g.about), items: g.items.map(one).filter(Boolean) }));
}
