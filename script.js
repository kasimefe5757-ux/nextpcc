const temaBtn = document.getElementById("temaBtn");
if (temaBtn) {
  temaBtn.addEventListener("click", () => {
    document.body.classList.toggle("acik-tema");
  });
}

const form = document.getElementById("iletisimForm");
const sonuc = document.getElementById("formSonuc");
if (form && sonuc) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ad = document.getElementById("ad").value.trim();
    const konu = document.getElementById("konu").value;
    sonuc.textContent = `${ad} için "${konu}" kaydı kontrol edildi.`;
  });
}const iletisimForm = document.getElementById("iletisimForm");
const formSonuc = document.getElementById("formSonuc");

if (iletisimForm && formSonuc) {
  iletisimForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const ad = document.getElementById("ad")?.value.trim() || "";
    const eposta = document.getElementById("eposta")?.value.trim() || "";
    const konu = document.getElementById("konu")?.value || "";
    const mesaj = document.getElementById("mesaj")?.value.trim() || "";
    const kvkk = document.getElementById("kvkk");

    if (!ad || !eposta || !mesaj) {
      formSonuc.textContent = "Lütfen zorunlu alanları doldur.";
      return;
    }

    if (kvkk && !kvkk.checked) {
      formSonuc.textContent = "Devam etmek için KVKK onay kutusunu işaretle.";
      return;
    }

    formSonuc.textContent = `Kayıt kontrol edildi: ${ad} (${eposta}) — ${konu} talebi hazır.`;
  });
}