function addHabit() {

    let input = document.getElementById("habitInput");
    let habit = input.value;

    if(habit === ""){
        alert("Please enter a habit.");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = habit +
    " <button class='deleteBtn' onclick='deleteHabit(this)'>Delete</button>";

    document.getElementById("habitList").appendChild(li);

    input.value = "";
}

function deleteHabit(button){
    button.parentElement.remove();
}