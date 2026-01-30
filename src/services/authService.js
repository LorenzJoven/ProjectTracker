import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../lib/firebase";

// --------------------
// SIGN UP
// --------------------
export const signUpUser = async ({
  email,
  password,
  fullName,
  address,
  country,
  phone,
  education,
}) => {
  const userCredential =
    await createUserWithEmailAndPassword(auth, email, password);

  const user = userCredential.user;

  await setDoc(doc(db, "users", user.uid), {
    fullName,
    email: user.email,
    address,
    country,
    phone,
    education,
    createdAt: serverTimestamp(),
  });

  await sendEmailVerification(user);

  return user;
};

// --------------------
// SIGN IN  ✅ THIS FIXES THE ERROR
// --------------------
export const signInUser = async (email, password) => {
  const userCredential =
    await signInWithEmailAndPassword(auth, email, password);

  return userCredential.user;
};
