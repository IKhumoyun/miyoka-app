// How many people come here and press Download: GoatCounter, without cookies. The numbers are at https://miyoka.goatcounter.com
// One fixed version, checked by the browser. It counts nothing on a local copy of the page. Buttons that count have data-goatcounter-click.
// To leave out your own visits, open the page once with #toggle-goatcounter at the end of its address.
window.goatcounter = { path: () => location.pathname.replace(/index\.html$/, "") };
document.head.append(Object.assign(document.createElement("script"), { async: true, src: "https://gc.zgo.at/count.v5.js", integrity: "sha384-atnOLvQb9t+jTSipvd75X2yginT4PjVbqDdlJAmxMm+wYElFmeR6EmLP5bYeoRVQ", crossOrigin: "anonymous" }));
document.head.lastChild.dataset.goatcounter = "https://miyoka.goatcounter.com/count";
