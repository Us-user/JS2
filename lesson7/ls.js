let main=document.querySelector('.main')
let avat=document.querySelector('.ava')
let namee=document.querySelector('.name')
let jobe=document.querySelector('.job')
let adde=document.querySelector('.add')
let qw=document.querySelector('.qw')
let btn2=document.querySelector('.sd')

let data2= JSON.parse(localStorage.getItem('data2')) || []

function savee(){
    localStorage.setItem('data2', JSON.stringify(data2))
}

btn2.onclick=()=>{
    qw.showModal()
}
adde.onclick=()=>{
    let newUser={
        id:new Date().getTime(),
        ava: avat.value,
        name:namee.value,
        job: jobe.value
    }
    data2.push(newUser)
    savee()
    get()
    qw.close()
}

function del(el){
    data2.filter((elem)=>elem.id!=el.id)
    savee()
    get()
}


function get(){
    main.innerHTML=''
    data2.forEach((elem)=>{
        let box=document.createElement('div')
        let img=document.createElement('img')
        let h2=document.createElement('h2')
        let p=document.createElement('p')
        let btn=document.createElement('button')

        img.src=elem.ava
        h2.innerHTML=elem.name
        p.innerHTML=elem.job
        img.style.width='200px'
        btn.innerHTML='delete'
        btn.onclick=()=>{
            del(elem)
        }
        
        box.append(img,h2,p,btn)
        main.append(box)
    })
}
get()

