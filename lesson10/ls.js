let main = document.querySelector('.main')
let add = document.querySelector('.add')
let dialog = document.querySelector('.dialog')
let ename = document.querySelector('.ename')
let save = document.querySelector('.save')
const api_list = 'http://localhost:3000/list'

let dialog2 = document.querySelector('.dialog2')
let aname = document.querySelector('.aname')
let save2 = document.querySelector('.save2')

let search=document.querySelector('.search')
let sel=document.querySelector('#sel')
let sort=document.querySelector('.sort')



// sort.onclick=async()=>{
//     let {data}=await axios(`${api_list}`)
//     sortUser(data)
// }

// function sortUser(data){
//     data.sort((a,b)=>a.name.localeCompare(b.name))
//     get(data)
// }

sort.onclick=()=>{
    sorted()
}

async function sorted() {
    try {
        let {data}=await axios.get(`${api_list}?_sort=name      `)
        get(data)
    } catch (error) {
        console.log(error);
    }
}

search.oninput=async()=>{
    try {
        let {data}=await axios.get(`${api_list}?name_like=${search.value}`)
        get(data)
    } catch (error) {
        console.log(error);        
    }
}

sel.onchange=async()=>{
    if(sel.value=='all'){
        getData()
    } else{
    try {
        let {data}=await axios.get(`${api_list}?status=${sel.value}`)
        get(data)
    } catch (error) {
        console.log(error);
    }}
}




async function getData() {
    try {
        let { data } = await axios.get(`${api_list}`)
        get(data)

    } catch (error) {
        console.log(error);
    }
}
getData()

async function deleteData(id) {
    try {
        await axios.delete(`${api_list}/${id}`)
        getData()

    } catch (error) {
        console.log(error);
    }
}

async function checkedData(e) {
    try {
        let {data}=await axios(`${api_list}/${e.id}`)
        await axios.put(`${api_list}/${data.id}`, {
            ...data,
            status: !data.status
        })
    } catch (error) {
        console.log(error);

    }
}
save.onclick = async () => {
    let {data} = await axios.get(`${api_list}/${idx}`)
    console.log(data);
    EditData(data)
}

async function EditData(data) {
    try {
        await axios.put(`${api_list}/${idx}`, {
            ...data,
            name: ename.value
        })
        getData()
    } catch (error) {
        console.log(error);
    }
}
add.onclick = () => {
    dialog2.showModal()
}
save2.onclick = () => {
    let newDats = {
        name: aname.value,
        status:false
    }
    addData(newDats)
}

async function addData(newDats) {
    try {
        await axios.post(`${api_list}`,newDats)
    } catch (error) {
        console.log(error);
    }
}


let idx = null
function get(data) {
    main.innerHTML = ""
    data.forEach((elem) => {
        let box = document.createElement('div')
        let h2 = document.createElement('h2')
        let btnDel = document.createElement('button')
        let inp = document.createElement('input')
        let btnEdit = document.createElement('button')

        h2.innerHTML = elem.name
        btnDel.innerHTML = 'Delete'
        inp.type = 'checkbox'
        inp.checked = elem.status
        btnEdit.innerHTML = 'Edit'

        if (elem.status) {
            h2.style.color = 'red'
        }

        btnDel.onclick = () => {
            deleteData(elem.id)
        }

        inp.onclick = () => {
            checkedData(elem)
        }
        btnEdit.onclick = () => {
            ename.value = elem.name
            dialog.showModal()
            idx = elem.id
        }



        box.append(h2, btnDel, btnEdit, inp)
        main.append(box)
    })
}