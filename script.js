<script>

function login(){

    let username =
    document.getElementById("username").value;

    let password =
    document.getElementById("password").value;

    if(username === "admin" &&
       password === "admin123"){

        document.getElementById("loginPage")
        .style.display = "none";

        document.getElementById("crmContainer")
        .style.display = "block";

    }

    else{

        alert("Invalid Username or Password");

    }

}

function logout(){

    document.getElementById("crmContainer")
    .style.display = "none";

    document.getElementById("loginPage")
    .style.display = "flex";

}

function showSection(sectionId,element){

    let sections =
    document.querySelectorAll(".section");

    sections.forEach(section=>{

        section.classList.remove("active-section");

    });

    document.getElementById(sectionId)
    .classList.add("active-section");

    let menuItems =
    document.querySelectorAll(".menu li");

    menuItems.forEach(item=>{

        item.classList.remove("active");

    });

    element.classList.add("active");

}

function addLead(){

    let name =
    document.getElementById("name").value;

    let email =
    document.getElementById("email").value;

    let source =
    document.getElementById("source").value;

    let status =
    document.getElementById("status").value;

    let notes =
    document.getElementById("notes").value;

    if(name === "" || email === "" || source === ""){

        alert("Please fill all fields");
        return;

    }

    let table =
    document.getElementById("leadTable");

    let row =
    table.insertRow();

    row.innerHTML = `
        <td>${name}</td>
        <td>${email}</td>
        <td>${source}</td>
        <td>
            <span class="status ${status}">
                ${status}
            </span>
        </td>
        <td>${notes}</td>
        <td>
            <button class="delete-btn"
            onclick="deleteLead(this)">
            Delete
            </button>
        </td>
    `;

    document.getElementById("name").value="";
    document.getElementById("email").value="";
    document.getElementById("source").value="";
    document.getElementById("notes").value="";

}

function deleteLead(button){

    button.parentElement.parentElement.remove();

}

</script>

</body>
</html>