//local
let q1 = document.querySelector('.q1')

let search = document.querySelector('.search')
let select = document.querySelector('#select')

let add = document.querySelector('.add')
let dialog = document.querySelector('.dialog')
let aname = document.querySelector('.aname')
let aage = document.querySelector('.aage')
let save = document.querySelector('.save')
let cansel = document.querySelector('.cansel')

let dialog2 = document.querySelector('.dialog2')
let ename = document.querySelector('.ename')
let eage = document.querySelector('.eage')
let save2 = document.querySelector('.save2')
let cansel2 = document.querySelector('.cansel2')

const local = 'http://localhost:3000/list'


//local

async function get() {
    try {
        let { data } = await axios.get(`${local}`)
        getData(data)
    } catch (error) {
        console.log(error);
    }
}
get()

async function delUser(id) {
    try {
        await axios.delete(`${local}/${id}`)
        get()
    } catch (error) {
        console.log(error);
    }
}

async function checkUser(id) {
    try {
        let { data } = await axios.get(`${local}/${id}`)
        await axios.put(`${local}/${data.id}`, {
            ...data,
            status: !data.status
        })
    } catch (error) {
        console.log(error);
    }
}

add.onclick = () => {
    dialog.showModal()
}
cansel.onclick = () => {
    dialog.close()
}
save.onclick = () => {
    let newUser = {
        name: aname.value,
        age: aage.value,
        status: false
    }
    addUser(newUser)
}

async function addUser(newUser) {
    try {
        await axios.post(`${local}`, newUser)
        get()
        dialog.close()
    } catch (error) {
        console.log(error);
    }
}

save2.onclick = () => {
    editUser()
}

async function editUser() {
    try {
        let { data } = await axios.get(`${local}/${idx}`)
        let editUs = {
            name: ename.value,
            age: eage.value,
            status: data.status
        }
        await axios.put(`${local}/${idx}`, editUs)
        get()
        dialog2.close()
    } catch (error) {
        console.log(error);
    }
}
cansel2.onclick = () => {
    dialog2.close()
}

search.oninput = async () => {
    try {
        let { data } = await axios.get(`${local}?name=${search.value}`)
        getData(data)
    } catch (error) {
        console.log(error);
    }
}

select.onchange = async () => {
    if (select.value == 'all') {
        return get()
    } else {
        try {
            let { data } = await axios.get(`${local}?status=${select.value}`)
            getData(data)
        } catch (error) {
            console.log(error);
        }
    }
}


let idx = null
function getData(data) {
    q1.innerHTML = ''
    data.forEach((elem) => {
        let box = document.createElement('div')
        let boxo2 = document.createElement('div')
        let name = document.createElement('h1')
        let age = document.createElement('h2')
        let btnDel = document.createElement('button')
        let btnEd = document.createElement('button')
        let inp = document.createElement('input')

        name.innerHTML = elem.name
        age.innerHTML = elem.age
        inp.type = 'checkbox'
        inp.checked = elem.status
        btnDel.innerText = 'Delete'
        btnEd.innerText = 'Edit'
        box.classList.add('box')
        boxo2.classList.add('boxo2')
        btnDel.classList.add('delete')
        btnEd.classList.add('edit')

        if (elem.status) {
            name.style.color = 'black'
            age.style.color = 'black'
            name.style.textDecoration = 'line-through'
            age.style.textDecoration = 'line-through'
        }

        btnDel.onclick = () => {
            delUser(elem.id)
        }
        inp.onclick = () => {
            checkUser(elem.id)
        }
        btnEd.onclick = () => {
            ename.value = elem.name
            eage.value = elem.age
            idx = elem.id
            dialog2.showModal()
        }

        boxo2.append(btnDel, btnEd, inp)
        box.append(name, age, boxo2)
        q1.append(box)
    })
}

//online
let q2 = document.querySelector('.q2')
let add2=document.querySelector('.add2')
let dialogo=document.querySelector('.dialogo')
let dialogo2=document.querySelector('.dialogo2')
let anameo=document.querySelector('.anameo')
let aageo=document.querySelector('.aageo')
let saveo=document.querySelector('.saveo')
let canselo=document.querySelector('.canselo')

let enameo=document.querySelector('.enameo')
let eageo=document.querySelector('.eageo')
let saveo2=document.querySelector('.saveo2')
let canselo2=document.querySelector('.canselo2')

let search2=document.querySelector('.search2')
let select2=document.querySelector('#select2')
const online = 'https://6915d6e5465a9144626dca39.mockapi.io/1/online'

search2.oninput=async()=>{
    try {
        let {data}=await axios.get(`${online}?name=${search2.value}`)
        getData2(data)
    } catch (error) {
        console.log(error);   
    }
}
canselo2.onclick=()=>{
    dialogo2.close()
}

saveo2.onclick = () => {
    editoUser()
}

async function editoUser() {
    try {
        let { data } = await axios.get(`${online}/${idx2}`)
        let editUs = {
            name: enameo.value,
            age: eageo.value,
            status: data.status
        }
        await axios.put(`${online}/${idx2}`, editUs)
        get2()
        dialogo2.close()
    } catch (error) {
        console.log(error);
    }
}

select2.onchange = async () => {
    if (select2.value == 'all') {
        return get2()
    } else {
        try {
            let { data } = await axios.get(`${online}?status=${select2.value}`)
            getData2(data)
        } catch (error) {
            console.log(error);
        }
    }
}

add2.onclick=()=>{
    dialogo.showModal()
}
canselo.onclick=()=>{
    dialogo.close()
}
saveo.onclick=()=>{
    let newUso={
        name:anameo.value,
        age:aageo.value,
        status:false
    }
    onlineadd(newUso)
}
async function onlineadd(newUso) {
    try {
        await axios.post(`${online}`,newUso)
        get2()
        dialogo.close()
        dialogo.clean()
    } catch (error) {
        console.log(error);
    }
}

async function get2() {
    try {
        let {data}=await axios.get(`${online}`)
        getData2(data)
        
    } catch (error) {
        console.log(error);
    }
}
get2()

async function deleteOnline(id){
    try {
        await axios.delete(`${online}/${id}`)
        get2()
    } catch (error) {
        console.log(error);
    }
}

async function checkUser2(id) {
    try {
        let {data}=await axios.get(`${online}/${id}`)
        let newUsero={
            ...data,
            status: !data.status
        }
        await axios.put(`${online}/${id}`,newUsero)
        get2
    } catch (error) {
        console.log(error);
    }
}

let idx2=null
function getData2(data){
    q2.innerHTML=''
    data.forEach((elem)=>{
        let boxo = document.createElement('div')
        let boxo2 = document.createElement('div')
        let name = document.createElement('h1')
        let age = document.createElement('h2')
        let btnDel2 = document.createElement('button')
        let btnEd2 = document.createElement('button')
        let inp2 = document.createElement('input')

        name.innerHTML = elem.name
        age.innerHTML = elem.age
        inp2.type = 'checkbox'
        inp2.checked = elem.status
        btnDel2.innerText = 'Delete'
        btnEd2.innerText = 'Edit'
        boxo.classList.add('boxo')
        boxo2.classList.add('boxo2')
        btnDel2.classList.add('delete')
        btnEd2.classList.add('edit')

        btnEd2.onclick = () => {
            enameo.value = elem.name
            eageo.value = elem.age
            idx2 = elem.id
            dialogo2.showModal()
        }

        if (elem.status) {
            name.style.color = 'black'
            age.style.color = 'black'
            name.style.textDecoration = 'line-through'
            age.style.textDecoration = 'line-through'
        }

        btnDel2.onclick=()=>{
            deleteOnline(elem.id)
        }
        inp2.onclick=()=>{
            checkUser2(elem.id)
        }


        boxo2.append(btnDel2, btnEd2, inp2)
        boxo.append(name, age, boxo2)
        q2.append(boxo)
    })
}
