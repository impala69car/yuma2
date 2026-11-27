// auth.js
import { app, analytics } from "./firebase.js";

// Теперь можно использовать app, например, для Firebase Authentication:
import { getAuth } from "firebase/auth";
const auth = getAuth(app);