const joke  = document.getElementById("joke");
const card = document.getElementById("card");
 async function getjoke(){
    const api =  await fetch ( "https://official-joke-api.appspot.com/random_joke") ; 
    try {
          if(!api.ok) throw Error ("there no joke i m soory ")
            const data  = await  api.json();
             card.innerHTML = `
      <p>${data.setup}</p>
      <p><strong>${data.punchline}</strong></p>
    `;
    }catch (error){
        console.log("error");
    }
    
 }
 function clea(){
    card.innerHTML=""
 }