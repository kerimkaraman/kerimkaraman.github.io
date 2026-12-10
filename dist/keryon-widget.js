// Keryon chat widget: the portfolio assistant, answering visitors' questions about Kerim.
// It runs on Kerim's own Keryon server; the publication only accepts requests from this site.
(function () {
  var WIDGET_URL = "https://keryon.77.216.242.242.sslip.io/widget.js";
  var API_URL = "https://keryon.77.216.242.242.sslip.io/api";
  var PUBLICATION_ID = "6b1b080a85f37b73bed37716";

  var script = document.createElement("script");
  script.src = WIDGET_URL;
  script.async = true;
  script.dataset.keryonPublicationId = PUBLICATION_ID;
  script.dataset.keryonApiUrl = API_URL;
  document.body.appendChild(script);
})();
