(function () {
  function initAccordion() {
    const groups = document.querySelectorAll('[fs-accordion="group"]');

    groups.forEach(group => {
      const items = group.querySelectorAll('[fs-accordion="item"]');

      items.forEach(item => {
        const trigger = item.querySelector('[fs-accordion="trigger"]');
        const content = item.querySelector('[fs-accordion="content"]');

        trigger.setAttribute("role", "button");
        trigger.setAttribute("tabindex", "0");

        content.style.maxHeight = "0px";
        content.style.overflow = "hidden";
        content.style.transition = "max-height 0.3s ease";

        trigger.addEventListener("click", () => toggle(item, items));
        trigger.addEventListener("keypress", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            toggle(item, items);
          }
        });
      });

      function toggle(currentItem, items) {
        const isOpen = currentItem.classList.contains("active");

        items.forEach(item => {
          item.classList.remove("active");
          const content = item.querySelector('[fs-accordion="content"]');
          content.style.maxHeight = null;
        });

        if (!isOpen) {
          currentItem.classList.add("active");
          const content = currentItem.querySelector('[fs-accordion="content"]');
          content.style.maxHeight = content.scrollHeight + "px";
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", initAccordion);
})();