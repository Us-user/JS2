let promise=new Promise((resolwe,reject)=>{
    let n=Math.random()*100
    if(n>50){
        resolwe (true)
    }
    else{
        reject(false)
    }
})

promise
    .then((value)=>{
        console.log((value));
    })
    .catch((reason)=>{
        console.log(reason);
        
    })