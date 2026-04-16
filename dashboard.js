import { supabase } from "./supabase.js";

// GET USER
const { data: { user } } = await supabase.auth.getUser();

if (!user) {
  window.location.href = "auth.html";
}

document.getElementById("userEmail").innerText = user.email;

// LOGOUT
window.logout = async function () {
  await supabase.auth.signOut();
  window.location.href = "auth.html";
};