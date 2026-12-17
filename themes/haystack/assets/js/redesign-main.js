// Page behaviours carried over from the previous site. Navigation, newsletter
// forms and GitHub stars are handled by static/js/redesign-*.js.
import { accordions } from "./accordions";
import { ambassadorForm } from "./ambassador-form";
import { consentEmbeds } from "./consent-embeds";

const ready = (fn) => {
  if (document.readyState != "loading") {
    fn();
  } else {
    document.addEventListener("DOMContentLoaded", fn);
  }
};

ready(accordions);
ready(ambassadorForm);
ready(consentEmbeds);
