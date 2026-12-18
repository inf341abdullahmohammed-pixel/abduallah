
document.addEventListener("DOMContentLoaded", function () {

  const mainGalleryImg = document.getElementById("main-gallery-img");

  const galleryCaption = document.getElementById("gallery-caption");

  const thumbButtons = document.querySelectorAll(".thumb-btn");

  if (mainGalleryImg && galleryCaption && thumbButtons.length > 0) {
   
    thumbButtons.forEach(function (button) {
    
      button.addEventListener("click", function () {
        
        const newSrc = button.getAttribute("data-src");
        
        const newCaption = button.getAttribute("data-caption");

        mainGalleryImg.src = newSrc;
        mainGalleryImg.alt = newCaption;
        
        galleryCaption.textContent = newCaption;

        
        thumbButtons.forEach(function (btn) {
          btn.classList.remove("active-thumb");
        });
        
        button.classList.add("active-thumb");
      });
    });
  }



  const form = document.getElementById("contact-form");
  
  const feedback = document.getElementById("form-feedback");

  
  if (!form || !feedback) {
    return;
  }

  
  form.addEventListener("submit", function (event) {
    
    event.preventDefault();

    
    const nameInput = document.getElementById("full-name").value.trim();
    
    const emailInput = document.getElementById("email").value.trim();
    
    const subjectInput = document.getElementById("subject").value.trim();
    
    const messageInput = document.getElementById("message").value.trim();

    
    if (!nameInput || !emailInput || !subjectInput || !messageInput) {
      
      feedback.textContent = "يرجى تعبئة جميع الحقول المطلوبة قبل الإرسال.";
      
      feedback.className = "feedback-msg error";
      
      return;
    }

    
    if (!emailInput.includes("@") || !emailInput.includes(".")) {
      
      feedback.textContent = "يرجى إدخال بريد إلكتروني صحيح.";

      feedback.className = "feedback-msg error";
      
      return;
    }

    
    feedback.textContent = "شكراً لك يا " + nameInput + "، تم استلام رسالتك بنجاح.";
    
    feedback.className = "feedback-msg success";
    
    form.reset();
  });
});

