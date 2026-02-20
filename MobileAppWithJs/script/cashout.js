document.getElementById("cashout-btn").addEventListener('click',(event)=>{
    event.preventDefault();
    const agentNumber = document.getElementById("agent-number").value;
    const amount = document.getElementById("amount").value;
    const pinNumber = document.getElementById("password").value;
    const currentBalance =parseInt(document.getElementById("balance").innerText);
    const newBalance =currentBalance-amount;
    if(newBalance<0){
        alert('Insuffisient Balance');
        return;
    }
    console.log(typeof currentBalance);

    
    
    agentNumber === "01735245738" && pinNumber === "2648"
      ? document.getElementById("balance").innerText=newBalance
      : console.log("Invalid pin");

    
});