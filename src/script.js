    let taskList = document.getElementById('taskList'); // c'est l'edroit ou toute lignes de tache seront ajouter

    //fontion pour ajouter une tache
    function ajouterTache() {
        let taskInput = document.getElementById('taskInput');// recupere cequi est dans la zonde de saisir.
        let taskText = taskInput.value.trim(); // trim supprime les espaces vides au début et à la fin d’une chaîne de caractère

        if (taskText === "") return;

        let tr = document.createElement('tr');

        // tâche
        let tdTask = document.createElement('td');
        tdTask.textContent = taskText; // on utilise textContent pour mettre juste le texte, affiche le texte de la tâche
        tdTask.className = "border px-4 py-2"; //class namme permmet d'appliquer plusieurs proprites ccss a un element

        // bouton modifier
        let tdEdit = document.createElement('td');
        tdEdit.className = "border px-4 py-2 text-center";
        let editButton = document.createElement('button');
        editButton.innerHTML = '<i class="fas fa-edit"></i>';
        editButton.className = "bg-yellow-400 px-2 py-1 rounded";
        editButton.onclick = function() { editTask(tdTask); };// quand on clique sur le bouton modifier la fonction edittask estt appeler avec la cellule tdtask
        tdEdit.appendChild(editButton);  //appendChild ajoute un élément enfant à un élément parent dans le DOM

        // bouton supprimer
        let tdDelete = document.createElement('td');
        tdDelete.className = "border px-4 py-2 text-center";
        let deleteButton = document.createElement('button');
        deleteButton.innerHTML = '<i class="fas fa-trash"></i>';
        deleteButton.className = "bg-red-500 text-white px-2 py-1 rounded";
        deleteButton.querySelector('i').classList.add('text-lg');
        deleteButton.onclick = function() { deleteTask(tr); };
        tdDelete.appendChild(deleteButton); //appendChild ajoute un élément enfant à un élément parent dans le DOM

        tr.appendChild(tdTask);
        tr.appendChild(tdEdit);
        tr.appendChild(tdDelete);

        // ajouter la ligne au tableau
        taskList.appendChild(tr);
        taskInput.value = "";
    }

    // fonction modifier
    function editTask(tdTask) {
        let ancienText = tdTask.textContent;
        let newText = prompt("Modifier la tâche :", ancienText); //prompt Ouvre la boite de dialogue pour modifier le texte
        if (newText && newText.trim() !== "") {
            tdTask.textContent = newText.trim();
        }
    }
    // fonction supprimer
    function deleteTask(tr) {
        tr.remove();
    }
 