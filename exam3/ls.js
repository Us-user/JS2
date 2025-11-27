let api = 'https://to-dos-api.softclub.tj/api/to-dos'
let main = document.querySelector('.tbody')
let form = document.querySelector('.form')
let info = document.querySelector('.info')

let edit = document.querySelector('.edit')
let ename = document.querySelector('.ename')
let edesc = document.querySelector('.edesc')
let save = document.querySelector('.save')
let cansel = document.querySelector('.cansel')

let addi = document.querySelector('.addi')
let formi = document.querySelector('.formi')

async function get() {
    try {
        let { data } = await axios.get(api)
        getUsers(data.data)
    } catch (error) {
        console.log(error);
    }
}
get()

async function deleteUser(id) {
    try {
        await axios.delete(`${api}?id=${id}`)
        get()
    } catch (error) {
        console.log(error);
    }
}

form.onsubmit = (e) => {
    e.preventDefault()
    let newUser = new FormData()
    newUser.append('Name', e.target.name.value)
    newUser.append('Description', e.target.desc.value)
    for (let i = 0; i < e.target.filee.files.length; i++) {
        newUser.append("Images", e.target.filee.files[i])
    }
    console.log(Object.entries(newUser));

    addUser(newUser)
    form.reset()
}

async function addUser(newUser) {
    try {
        await axios.post(`${api}`, newUser)
        get()
    } catch (error) {
        console.log(error);
    }
}

save.onclick = () => {
    editUser()
}

async function editUser() {
    try {
        let { data } = await axios.get(`${api}/${idx}`)
        let user = data.data
        let newUser = {
            ...user,
            name: ename.value,
            description: edesc.value,
            id: idx
        }
        await axios.put(api, newUser)
        edit.close()
        get()
    } catch (error) {
        console.log(error);
    }
}
cansel.onclick=()=>{
    edit.close()
}

async function infous(id) {
    try {
        let { data } = await axios.get(`${api}/${id}`)
        let user = data.data
        let img = document.createElement('img')
        let name = document.createElement('h1')
        let desc = document.createElement('p')
        let btn = document.createElement('button')
        img.width=120
        img.height=120
        btn.innerText = 'Close'
        btn.onclick = () => {
            info.close()
            info.innerHTML = ''
        }

        name.innerHTML = user.name
        desc.innerHTML = user.description
        img.src = `https://to-dos-api.softclub.tj/images/${user.images[0].imageName}`
        info.append(img, name, desc, btn)
    } catch (error) {
        console.log(error);
    }
}

formi.onsubmit = (e) => {
    e.preventDefault()
    let add = new FormData()
    for (let i = 0; i < e.target.img.files.length; i++) {
        add.append('Images', e.target.img.files[i])
    }
    addimg(add)
}

async function addimg(add) {
    try {
        await axios.post(`${api}/${idx}/images`,add)
        get()
        formi.reset()
        addi.close()
    } catch (error) {
        console.log(error);
    }
}

async function deleteImg(id) {
    try {
        await axios.delete(`${api}/images/${id}`)
        get()
    } catch (error) {
        console.log(error);
    }
}

async function check(id) {
    try {
        await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`)
        get()
    } catch (error) {
        console.log(error);
    }
}


let idx = null
function getUsers(list) {
    main.innerHTML = ''
    list.forEach((elem) => {
        let tr = document.createElement('tr')
        let td1 = document.createElement('td')
        let td2 = document.createElement('td')
        let td3 = document.createElement('td')
        let td4 = document.createElement('div')
        let boxImg = document.createElement('div')
        let name = document.createElement('h1')
        let desc = document.createElement('p')
        let par = document.createElement('div')
        let inp=document.createElement('input')

        let btnDelete = document.createElement('button')
        let btnEdit = document.createElement('button')
        let btnInfo = document.createElement('button')
        let btnaimg = document.createElement('button')

        btnDelete.innerText = 'Delete'
        inp.type='checkbox'
        btnEdit.innerText = 'Edit'
        btnInfo.innerText = "Info"
        btnaimg.innerText = 'AddImage'
        btnaimg.onclick = () => {
            addi.showModal()
            idx = elem.id
        }

        name.innerHTML = elem.name
        desc.innerHTML = elem.description

        elem.images.forEach((e) => {
            let img = document.createElement('img')
            let btnimg = document.createElement('button')
            img.src = `https://to-dos-api.softclub.tj/images/${e.imageName}`
            btnimg.innerText = 'Delete'
            btnimg.onclick = () => {
                deleteImg(e.id)
            }
            img.width = 40
            img.height = 40
            boxImg.classList.add('qwq')
            boxImg.append(img,btnimg)
        })

        btnDelete.onclick = () => {
            deleteUser(elem.id)
        }
        btnEdit.onclick = () => {
            ename.value = elem.name
            edesc.value = elem.description
            idx = elem.id
            edit.showModal()
        }
        btnInfo.onclick = () => {
            infous(elem.id)
            info.showModal()
        }
        inp.onclick=()=>{
            check(elem.id)
        }
        inp.checked=elem.isCompleted

        if(elem.isCompleted){
            name.style.color='red   '
        }


        tr.append(td1, td2, td3, td4)
        td1.append(boxImg)
        td2.append(name)
        td3.append(desc)
        td4.append(par)
        main.append(tr)
        par.append(btnDelete, btnEdit, btnInfo,btnaimg,inp)
    })
}