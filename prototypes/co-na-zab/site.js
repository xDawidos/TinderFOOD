// PROTOTYPE - NOT FOR PRODUCTION
// Site settings the app's owner sets once, for every user. Not tuning values: those live in config.js.
//
// googleEmbedKey: a Google Maps Platform key with only "Maps Embed API" enabled, restricted in
// Google Cloud Console to this site's address (e.g. https://raw.githack.com/* or your domain).
// An embed key always travels in the page to the browser (the iframe needs it), so the
// restrictions are what protect it, not secrecy. Empty: cards show the estimated rating instead.
window.SITE = {
  googleEmbedKey: '',
};
