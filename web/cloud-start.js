/* use the real server when config.js is filled in; otherwise the built-in demo server */
if (window.CLIENTLY_FIREBASE && window.CloudFirebase) window.Cloud = window.CloudFirebase.make(window.CLIENTLY_FIREBASE);
