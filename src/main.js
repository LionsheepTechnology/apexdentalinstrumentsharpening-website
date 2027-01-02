import "bootstrap/dist/css/bootstrap.min.css";
import "@fontsource-variable/nunito";
import "./styles.css";

// Import only the Bootstrap plugins the site uses, to keep the bundle small.
// For example: import "bootstrap/js/dist/collapse";

// Build the email address here, so simple scrapers do not find it in the HTML.
const email = document.querySelector("#email");
if (email) {
  const name = encodeURIComponent(email.dataset.name);
  const domain = encodeURIComponent(email.dataset.domain);
  email.href = `mailto:${name}@${domain}`;
  email.textContent = `${name}@${domain}`;
}
