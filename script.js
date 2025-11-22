const modal = document.getElementById('modal');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');

openModalBtn.onclick = function() {
  modal.style.display = 'block';
}

closeModalBtn.onclick = function() {
  modal.style.display = 'none';
}

window.onclick = function(event) {
  if (event.target == modal) {
    modal.style.display = 'none';
  }
}

function toggleForm(){
    var form = document.getElementById("contactForm");
    var overlay = document.getElementById("overla");

    if (form.style.display === "none" || form.style.display === "") {
      form.style.display = "block";
      overlay.style.display = "block"; 
    } else {
      closeForm();
    }
  }
  function closeForm(){
    document.getElementById("contactForm").style.display = "none";
    document.getElementById("overla").style.display = "none";
  }
  document.addEventListener("DOMContentLoaded", function () {
    const selectElement = document.getElementById("budget");

    selectElement.style.color = "#9e9e9e";

    selectElement.addEventListener("change", function () {
        if (this.value === "") {
            this.style.color = "#9e9e9e";
        } else {
            this.style.color = "black"; 
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const selectElementBudget2 = document.getElementById("Budget2");
    selectElementBudget2.style.color = "#727272"; 
    selectElementBudget2.addEventListener("change", function () {
        if (this.value === "") {
            this.style.color = "#727272";
        } else {
            this.style.color = "black"; 
        }
    });

    
    const selectElementBudget1 = document.getElementById("budget1");
    selectElementBudget1.style.color = "#9e9e9e"; 

    selectElementBudget1.addEventListener("change", function () {
        if (this.value === "") {
            this.style.color = "#9e9e9e";
        } else {
            this.style.color = "black"; 
        }
    });

});
