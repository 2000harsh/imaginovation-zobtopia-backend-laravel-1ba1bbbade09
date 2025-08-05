import { initializeApp } from "firebase/app";
import { getMessaging } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyBvIkMZi9D-08SDJtGt2NniMh3c7N1C6Xs",
  projectId: "zobtopia-b46b2",
  messagingSenderId: "2848347520",
  appId: "1:2848347520:web:c3203d199b11bfbcd4dd65",
};

const firebaseApp = initializeApp(firebaseConfig);
const messaging = getMessaging(firebaseApp);

export { messaging };
