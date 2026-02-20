function getValueFromId(id){
    const value=document.getElementById(id).value;
    return value;
}
function getBalance(){
    const currentBalance = parseInt(
      document.getElementById("balance").innerText,
    );
    return currentBalance;
}
function setBalance(ammount){
   document.getElementById("balance").innerText = ammount;
}