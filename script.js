const faqs = document.querySelectorAll(".faq-question");

faqs.forEach((faq) => {
  faq.querySelector(".question").addEventListener("click", () => {
    
    
    faqs.forEach((item) => {
      if (item !== faq) {
        item.classList.remove("active");
        item.querySelector("img").src = "icon-plus.svg";
      }
    });

   
    faq.classList.toggle("active");

    const icon = faq.querySelector("img");

    if (faq.classList.contains("active")) {
      icon.src = "icon-minus.svg";
    } else {
      icon.src = "icon-plus.svg";
    }
  });
});
