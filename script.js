
let proposals = [];

function login() {
    document.getElementById("loginPage").style.display = "none";

    document.getElementById("dashboard").style.display = "block";

}

function logout() {

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("loginPage").style.display = "flex";

}



function submitProposal() {

    let title = document.querySelector('input[placeholder="Enter Project Title"]');

    let department = document.querySelector("select");

    let budget = document.querySelector('input[placeholder="Estimated Cost"]');

    let description = document.querySelector("textarea");

    if (
        title.value === "" ||
        budget.value === "" ||
        description.value === ""
    ) {

        alert("Please fill all fields.");

        return;

    }

    let proposal = {

        id: Date.now(),

        title: title.value,

        department: department.value,

        budget: budget.value,

        description: description.value,

        status: "Pending"

    };

    proposals.push(proposal);

    alert("Proposal Submitted Successfully!");

    title.value = "";

    budget.value = "";

    description.value = "";

    updateDashboard();

}



function updateDashboard() {

    let total = proposals.length;

    let approved = proposals.filter(p => p.status === "Approved").length;

    let pending = proposals.filter(p => p.status === "Pending").length;

    let rejected = proposals.filter(p => p.status === "Rejected").length;

    let cards = document.querySelectorAll(".card h3");

    if(cards.length >= 4){

        cards[0].innerHTML = total;

        cards[1].innerHTML = approved;

        cards[2].innerHTML = pending;

        cards[3].innerHTML = rejected;

    }

}



function resetForm(){

    document.getElementById("proposalForm").reset();

}


window.onload = function(){

    updateDashboard();

};


function approveProposal(id){

    let proposal = proposals.find(p => p.id === id);

    if(proposal){

        proposal.status = "Approved";

        alert("Proposal Approved Successfully.");

        updateDashboard();

        displayProposals();

    }

}

function rejectProposal(id){

    let proposal = proposals.find(p => p.id === id);

    if(proposal){

        proposal.status = "Rejected";

        alert("Proposal Rejected Successfully.");

        updateDashboard();

        displayProposals();

    }

}



function displayProposals(){

    let tbody = document.querySelector("#proposalTable tbody");

    if(!tbody) return;

    tbody.innerHTML = "";

    proposals.forEach(function(proposal){

        let row = `

        <tr>

        <td>${proposal.id}</td>

        <td>${proposal.title}</td>

        <td>${proposal.department}</td>

        <td>₹${proposal.budget}</td>

        <td>${proposal.status}</td>

        <td>

        <button onclick="approveProposal(${proposal.id})">Approve</button>

        <button onclick="rejectProposal(${proposal.id})">Reject</button>

        </td>

        </tr>

        `;

        tbody.innerHTML += row;

    });

}



function searchProposal(){

    let input = document.querySelector(".proposal-list input");

    if(!input) return;

    let filter = input.value.toLowerCase();

    let rows = document.querySelectorAll("#proposalTable tbody tr");

    rows.forEach(function(row){

        let text = row.innerText.toLowerCase();

        if(text.indexOf(filter) > -1){

            row.style.display = "";

        }

        else{

            row.style.display = "none";

        }

    });

}



function generateWorkOrder(){

    alert("Work Order Generated Successfully.");

}



function committeeApprove(){

    alert("Expert Committee Recommendation Submitted.");

}



function addNotification(message){

    let list = document.querySelector(".notification-section ul");

    if(!list) return;

    let item = document.createElement("li");

    item.innerHTML = message;

    list.prepend(item);

}



setInterval(function(){

    let date = new Date();

    console.log("System Running : " + date.toLocaleTimeString());

},60000);


function saveData(){

    localStorage.setItem(
        "proposals",
        JSON.stringify(proposals)
    );

}

function loadData(){

    let data = localStorage.getItem("proposals");

    if(data){

        proposals = JSON.parse(data);

        displayProposals();

        updateDashboard();

    }

}



function deleteProposal(id){

    if(confirm("Delete this proposal?")){

        proposals = proposals.filter(function(p){

            return p.id !== id;

        });

        saveData();

        displayProposals();

        updateDashboard();

    }

}



function editProposal(id){

    let proposal = proposals.find(function(p){

        return p.id === id;

    });

    if(!proposal){

        return;

    }

    let title = prompt(
        "Edit Project Title",
        proposal.title
    );

    if(title !== null){

        proposal.title = title;

        saveData();

        displayProposals();

    }

}



function saveSettings(){

    alert("Settings Saved Successfully.");

}


function logout(){

    if(confirm("Do you want to Logout?")){

        document.getElementById("dashboard").style.display="none";

        document.getElementById("loginPage").style.display="flex";

    }

}


function exportReport(){

    alert("Report Generated Successfully.");

}


function refreshDashboard(){

    displayProposals();

    updateDashboard();

}



window.onload=function(){

    loadData();

    updateDashboard();

};



setInterval(function(){

    saveData();

},30000);



setInterval(function(){

    let clock=document.getElementById("clock");

    if(clock){

        clock.innerHTML=new Date().toLocaleString();

    }

},1000);



if(proposals.length===0){

    proposals.push({

        id:101,

        title:"ERP Implementation",

        department:"Information Technology",

        budget:1200000,

        description:"ERP System",

        status:"Approved"

    });

    proposals.push({

        id:102,

        title:"Safety Monitoring",

        department:"Mechanical",

        budget:850000,

        description:"Safety Sensors",

        status:"Pending"

    });

    saveData();

}