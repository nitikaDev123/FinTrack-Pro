/** For Registration Page **/
let userForm = document.getElementById("userForm");
if(userForm)
userForm.addEventListener("submit", function saveUser(e){
    e.preventDefault();
const text1 = document.getElementById("text1").value;
const pass1 = document.getElementById("pass1").value;


let users = JSON.parse(localStorage.getItem("users")) || [];


const userExists = users.some(user => user.text1 === text1 && user.pass1 === pass1);
    if(userExists) {
        alert("user already exists");
        document.getElementById("text1").value = "";
        document.getElementById("pass1").value = "";
        return;
        
    }

    let user = {
        text1: text1,
        pass1: pass1
    };
    users.push(user);

localStorage.setItem("users", JSON.stringify(users));    

alert("users saved!")
document.getElementBy=Id("text1").value = "";
document.getElementById("pass1").value = "";
userForm.reset();

});

/**for login page **/
let loginForm = document.getElementById("loginForm");
if(loginForm)
loginForm.addEventListener("submit", function loginUser(e){
    e.preventDefault();
const text2 = document.getElementById("text2").value;
const pass2 = document.getElementById("pass2").value;


let users = JSON.parse(localStorage.getItem("users")) || [];


const userExists = users.find(user => user.text1 === text2 && user.pass1 === pass2);
    if(userExists) {
        alert("login Successful");
        window.location.href="mainpage.html";
    }
    else{
        alert("Invalid user and password");    
        
    }
localStorage.setItem("text2",text2);
showUser();

});

function showUser(){
    const name = localStorage.getItem("text2");
    const display= document.getElementById("output");
    
    if(display && name){
    display.innerText = name;
    }
}
showUser();

/** Show Add Transactions page**/
let AddTransaction = document.getElementById("openAddModalBtn");
let transactionModal = document.getElementById("transactionModal");
let cancelBtn = document.getElementById("cancelBtn");

if(AddTransaction){
AddTransaction.addEventListener("click",function(e){
    transactionModal.style.display="flex";
});
}
if(cancelBtn)
cancelBtn.addEventListener("click",function(e){
    transactionModal.style.display="none";
});    


/** Add Transactions **/
let transactionForm=document.getElementById("transactionForm");
if(transactionForm)
    transactionForm.addEventListener("submit",function(e){
        e.preventDefault();

        const txType = document.getElementById("txType").value;
        const txDescription = document.getElementById("txDescription").value;
        const txAmount = document.getElementById("txAmount").value;
        const txDate = document.getElementById("txDate").value;
        const txCategory = document.getElementById("txCategory").value;
        

    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];    

    let transaction = {
        txType: txType,
        txDescription: txDescription,
        txAmount: txAmount,
        txDate: txDate,
        txCategory: txCategory

    };
    transactions.push(transaction);

    localStorage.setItem("transactions", JSON.stringify(transactions));    

    transactionModal.style.display="none";
});
    

document.addEventListener("DOMContentLoaded",()=>{
    const transactions = JSON.parse(localStorage.getItem("transactions")) || [];
    const transactionTableBody = document.getElementById("transactionTableBody");
     

    transactionTableBody.innerHTML = "";
    if(transactionTableBody && transactions)
    {   
        
        transactions.forEach(person => {
            transactionTableBody.innerHTML += `
                <tr>
                    <td style="padding: 16px 8px;border-bottom: 1px solid var(--border-color);font-size: 14px;">
                    ${person.txDate}</td>
                    <td style="padding: 16px 8px;border-bottom: 1px solid var(--border-color);font-size: 14px;">${person.txDescription}</td>
                    <td style="padding: 16px 8px;border-bottom: 1px solid var(--border-color);font-size: 14px;">${person.txCategory}</td>
                    <td style="padding: 16px 8px;border-bottom: 1px solid var(--border-color);font-size: 14px;">${person.txAmount}</td>
                    <td><button style="color: blue"; id="updateBtn">
                    <i class="fa-solid fa-pen"></i></button>
                    
                    <button style="color: red" id="deleteBtn">
                    <i class="fa-solid fa-trash"></i><button>
                    </td>
                </tr> `;

                let updateBtn = document.getElementById("updateBtn");
                let deleteBtn = document.getElementById("deleteBtn");
                if(updateBtn)
                updateBtn.addEventListener("click",(index)=>{

                //txType = txType.value;
                //txDescription =txDescription.value;
                //txAmount = ${person.txAmount};
                //txDate = `${person.txDate}`;
                //txCategory = ${person.txCategory};
    
                transactionModal.style.display="flex";
                                
                });
                
                if(deleteBtn)
                    deleteBtn.addEventListener("click",(index)=>{
                        transactions.splice(index,1);
                });  
        });

        
    }

    

});

   
