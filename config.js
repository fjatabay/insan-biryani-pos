// Cloud sync settings.
// databaseURL: Firebase console -> Realtime Database -> Data tab -> the URL at the top.
// Only databaseURL is required. Leave it empty to run local-only (no sync).
window.POS_CONFIG = {
  firebase: {
    apiKey: "",
    authDomain: "",
    databaseURL: "https://insanbiryani-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "",
    appId: ""
  },
  // Folder in the database for this app's data. Use another name (e.g. "pos-test")
  // to start a separate, empty data set. Update database.rules.json to match.
  dbRoot: "pos"
};
