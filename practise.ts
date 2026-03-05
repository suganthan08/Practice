async function getUser(){
    try{
        const res = await fetch("https://jsonplaceholder.typicode.com/users/1");
        const data = await res.json() as { name: string };
        console.log("user name:",data.name);
        
    }catch(error){
        console.log("Error:",error);
    }
}
getUser();