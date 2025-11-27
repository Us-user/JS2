let main = document.querySelector('.main')
let dialog = document.querySelector('.dialog')
let ename = document.querySelector('.ename')
let esurname = document.querySelector('.esurname')
let eage = document.querySelector('.eage')
let save = document.querySelector('.save')
let clos = document.querySelector('.close')

let add=document.querySelector('.add')
let dialog2 = document.querySelector('.dialog2')
let aname = document.querySelector('.aname')
let asurname = document.querySelector('.asurname')
let aage = document.querySelector('.aage')
let save2 = document.querySelector('.save2')
let close2 = document.querySelector('.close2')

let search=document.querySelector('.search')
let sselect=document.querySelector('#sselect')


let api = 'http://localhost:3000/data'


async function get() {
    try {
        let response = await fetch(`${api}`)
        let list = await response.json()
        getList(list)

    } catch (error) {
        console.log(error);
    }
}
get()
async function delUser(id) {
    try {
        await fetch(`${api}/${id}`, {
            method: "DELETE"
        })
    } catch (error) {
        console.log(error);
    }
}

save.onclick = async() => {
    let response=await fetch(`${api}/${idx}`)
    let uuser=await response.json()
    let newUser={
        name:ename.value,
        surname:esurname.value,
        age:eage.value,
        status:uuser.status
    }
    edUser(newUser)
}
clos.onclick=()=>{
    dialog.close()
}
async function edUser(newUser) {
    try {
        let response = await fetch(`${api}/${idx}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newUser)
        })
        get()

    } catch (error) {
        console.error(error);
    }
}

add.onclick=()=>{
    dialog2.showModal()
}
save2.onclick=()=>{
    let addUs={
        name:aname.value,
        surname:asurname.value,
        age:aage.value,
        status:false
    }
    addUser(addUs)
}

async function addUser(addUs){
    try {
        await fetch(`${api}`,{
            method:"POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(addUs)
        })
    } catch (error) {
        console.error(error);
    }
}

async function checkUser(elem) {
    let chUs={
        ...elem,
        status: !elem.status
    }
    try {
        await fetch(`${api}/${elem.id}`,{
            method:"PUT",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(chUs)
        })
        get()
    } catch (error) {
        console.error(error);
        
    }   
}

search.oninput=()=>sese()    
sselect.onchange=()=>sese()

async function sese() {
    try {
        let response=await fetch(`${api}`)
        let list=await response.json()
        console.log(list);
        
        let newList=list.filter((elem)=>{
            let se=elem.name.toLowerCase().includes(search.value.toLowerCase().trim())
            let se2=
            sselect.value=='all' ? true:
            sselect.value=='active' ? elem.status==true:
            sselect.value=='inactive' ? elem.status==false:
            true
            return se && se2
        })
        getList(newList)        
    } catch (error) {
        console.error(error);
    }
}


function getList(list) {
    main.innerHTML = ''
    list.forEach((elem) => {
        let box = document.createElement('div')
        let name = document.createElement('h1')
        let surname = document.createElement('h2')
        let age = document.createElement('p')
        let inp = document.createElement('input')
        let del = document.createElement('button')
        let ed = document.createElement('button')
        let box2=document.createElement('div')
        let br=document.createElement('br')
        let br2=document.createElement('br')

        name.innerHTML= elem.name
        surname.innerHTML = elem.surname
        age.innerHTML = elem.age
        inp.type = 'checkbox'
        inp.checked = elem.status
        box.classList.add('box')
        box2.classList.add('box2')
        del.innerText = 'Delete'
        ed.innerText = 'Edit'
        del.classList.add('del')
        ed.classList.add('ed')
        del.onclick = () => {
            delUser(elem.id)
        }
        ed.onclick = () => {
            ename.value = elem.name
            esurname.value = elem.surname
            eage.value = elem.age
            dialog.showModal()
            idx = elem.id
        }
        inp.onclick=()=>{
            checkUser(elem)
        }

        if(inp.checked==true){
            box.style.background='gray'
        }

        box2.append(del,ed,inp)
        box.append(name,br, surname,br2,age, box2)
        main.append(box)
    })
}