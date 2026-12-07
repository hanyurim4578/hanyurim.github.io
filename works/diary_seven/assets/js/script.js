document.querySelectorAll(".work-image").forEach(image => {

  image.addEventListener("click", () => {

    const layout = image.closest(".work-layout");
    const texts = layout.querySelectorAll(".hidden-text");

    texts.forEach(text => {
      text.classList.toggle("show");
    });

  });

});