const api='https://to-dos-api.softclub.tj/api/to-dos'

let main=document.querySelector('.main')
let formAdd=document.querySelector('.formAdd')
let dialog=document.querySelector('.dialog')

let ename=document.querySelector('.ename')
let edesc=document.querySelector('.edesc')
let save=document.querySelector('.save')
let cansel=document.querySelector('.cansel')
let files=document.querySelector('.files')

let dialog2=document.querySelector('.dialog2')

async function get() {
    try {
        let {data}=await axios.get(api)
        getList(data.data)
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

formAdd.onsubmit=(e)=>{
    e.preventDefault()
    let formData= new FormData()
    formData.append('Name',e.target.aname.value)
    formData.append('Description',e.target.adesc.value)
    for(let i in e.target.img.files){
        formData.append('Images', e.target.img.files[i])
    }
    addUser(formData)
    formAdd.reset()
}

async function addUser(formData) {
    try {
        await axios.post(`${api}`,formData)
        get()
    } catch (error) {
        console.log(error);
    }
}

cansel.onclick=()=>{
    dialog.close()
}

save.onclick=async()=>{
    try {
        let {data}=await axios.get(`${api}/${idx}`)
        let us=data.data

        let edUser={
            ...us,
            name:ename.value,
            description:edesc.value,
        }
        editUser(edUser)
    } catch (error) {
        console.log(error);
    }
}

async function editUser(edUser) {
    try {
        await axios.put(api, edUser)
        get()
        dialog.close()
    } catch (error) {
        console.log(error);
    }
}

async function infoUser(id) {
    dialog2.showModal()
    try {
        let btn=document.createElement('button')
        let {data}=await axios.get(`${api}/${id}`)
        let inUser=data.data
        let img=document.createElement('img')
        let infoName=document.createElement('h1')
        let infoDesc=document.createElement('p')
        img.width=140
        img.height=140
        infoName.innerHTML=inUser.name
        infoDesc.innerHTML=inUser.description
        btn.innerText='Close'
        console.log(inUser.images[0]);
        img.src=`https://to-dos-api.softclub.tj/images/${inUser.images[0].imageName}`
        
        btn.onclick=()=>{
            dialog2.innerHTML=''
            dialog2.close()
        }
        dialog2.append(img,infoName,infoDesc,btn)

    } catch (error) {
        console.log(error);
    }
}

async function checkUser(id) {
    try {
        let {data}=await axios.get(`${api}/${id}`)
        let elem=data.data
        let newUser={
            ...elem,
            isCompleted: !elem.isCompleted
        }
        await axios.put(api,newUser)
        get()
    } catch (error) {
        console.log(error);
    }
}

let idx=null
function getList(list){
    main.innerHTML=''
    list.forEach((elem)=>{
        let box=document.createElement('div')
        let name=document.createElement('h1')
        let desc=document.createElement('p')
        let inp=document.createElement('input')
        let btnDelete=document.createElement('button')
        let btnEdit=document.createElement('button')
        let btnInfo=document.createElement('button')

        name.innerHTML=elem.name
        desc.innerHTML=elem.description
        inp.type='checkbox'
        inp.checked=elem.isCompleted
        btnDelete.innerText='Delete'
        btnEdit.innerText='Edit'
        btnInfo.innerText='Info'

        elem.images.forEach((e)=>{
            let img=document.createElement('img')
            img.src = `https://to-dos-api.softclub.tj/images/${e.imageName}`
            img.width=200
            img.height=200
            box.append(img)
        })

        btnDelete.onclick=()=>{
            deleteUser(elem.id)
        }
        btnEdit.onclick=()=>{
            dialog.showModal()
            ename.value=elem.name
            edesc.value=elem.description
            idx=elem.id
        }
        btnInfo.onclick=()=>{
            infoUser(elem.id)
        }
        inp.onclick=()=>{
            checkUser(elem.id)
        }

        if(elem.isCompleted){
            name.style.background='red'
        }



        box.append(name,desc,btnDelete,btnEdit,btnInfo,inp)
        main.append(box)
    })
}