document.getElementById("addmoney-btn").addEventListener('click',()=>{
    
    const bankAccount = getValueFromId("add-money-bank");
    const accountNumber = getValueFromId("bank-account");
    const addAmount =parseInt(getValueFromId("add-amount"));
    const password = getValueFromId("pass");
    const currentBalance = getBalance();
    const newwBalance=currentBalance+addAmount;
    console.log(typeof addAmount)
    if(bankAccount=='Select a Bank' || accountNumber.length!=11 || addAmount<0 || password!='2648'){
        alert('please Select a bank');
    }
    setBalance(newwBalance)
});