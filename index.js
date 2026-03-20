
function GenerateWish(){
    let name = document.getElementById("name").value;
    let message = document.getElementById("message");
    
    if(name === ''){
        message.innerHTML = "Please enter your name";
        return;
    }

    message.innerHTML = "🌙 Eid Mubarak " + name + "! May Allah fill your life with happiness, peace and blessings.";
}