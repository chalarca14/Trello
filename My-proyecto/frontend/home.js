const supabase = supabaseJs.createClient(SUPA_URL, SUPA_ANON_KEY);
const email = user.email;
document.getElementById("email").textContent = email;

let currentSession = null;

// ------------ CARGAR SESIÓN ------------
async function cargarSesion() {
    const { data } = await supabase.auth.getSession();
    currentSession = data.session;

    if (!currentSession) {
        alert("Debes iniciar sesión.");
        window.location.href = "login.html";
        return;
    }

    // Mostrar email del usuario
    document.getElementById("userEmail").textContent =
        "Has iniciado sesión como: " + currentSession.user.email;
}

// ------------ CERRAR SESIÓN ------------
document.getElementById("btn-logout").addEventListener("click", async () => {
    await supabase.auth.signOut();
    window.location.href = "index.html";
});

// ------------ INICIO ------------
window.addEventListener("load", cargarSesion);

