const tasks = document.querySelectorAll(".task");

tasks.forEach(function(task) {

    task.addEventListener("click", function() {

       
        task.classList.toggle("done"); // Add or remove the "done" class

    });

});