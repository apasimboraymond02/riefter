/* ------------------------------------------------------------------
   Riefter — runtime configuration
   Edit this file to change contact details and form delivery without
   touching the app code. No rebuild is required on a static host.
   (For Render, commit the change and let it redeploy.)
------------------------------------------------------------------- */
window.RIEFTER_CONFIG = {
  // Where order briefs and project enquiries are sent.
  orderEmail: "hello@riefter.com",

  // Optional: a Formspree / Basin / custom endpoint that accepts JSON POSTs.
  // When set, briefs are submitted there instead of opening an email draft.
  formEndpoint: "",

  // Optional: a Calendly / Cal.com link used for "Book a call" buttons.
  // Leave blank to send people to the project brief form instead.
  bookingUrl: "",

  // Optional: add your live social profiles. Empty values are hidden.
  socials: {
    instagram: "",
    x: "",
    linkedin: "",
    github: "https://github.com/apasimboraymond02",
  },
};
