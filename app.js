function toggleMenu() {
  document.body.classList.toggle("open");
}

async function sendEmail(event) {
  event.preventDefault();

  try {
    document.body.classList.add("loading-open");

    await emailjs.sendForm("service_wvpjsk8", "template_cm5m4gv", event.target);

    document.querySelector(".contact__form").reset();
    document.body.classList.remove("loading-open");
    document.body.classList.add("success-open");
    setTimeout(() => document.body.classList.remove("success-open"), 5000);
  } catch {
    document.body.classList.remove("loading-open");
    alert(
      "An error has occured. Please try again later or contact me directly at steffentveit@outlook.com"
    );
  }
}

// template_cm5m4gv
// service_wvpjsk8
// 3uSFar3T3G6_IrFMR
