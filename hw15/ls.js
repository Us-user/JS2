
class List {
    constructor(api,api2) {
        this.api = api
        this.idx = 0
        this.search=document.querySelector('.search')
        this.main = document.querySelector('.main')
        this.form = document.querySelector('.form')
        this.form2 = document.querySelector('.form2')
        this.form3 = document.querySelector('.form3')
        this.dialog = document.querySelector('.dialog')
        this.dialog2= document.querySelector('.dialog2')
        this.dialog3= document.querySelector('.dialog3')

        this.get()
        this.add()
        this.edit()
        this.img()
        this.sea()

        this.api2=api2
        this.main2=document.querySelector('.main2')
        this.f2orm=document.querySelector('.f2orm')
        this.idx2=0
        this.q1=document.querySelector('.q1')
        this.q2=document.querySelector('.q2')
        this.q3=document.querySelector('.q3')
        this.qwq=document.querySelector('.qwq')

        this.get2()
        this.add2()
        this.ed()
    }
    async get() {
        let { data } = await axios.get(this.api)
        this.getList(data.data)
    }
    async deleteUser(id) {
        await axios.delete(`${this.api}?id=${id}`)
        this.get()
    }
    add() {
        this.form.onsubmit = (e) => {
            e.preventDefault()
            let newData = new FormData()
            newData.append('Name', e.target.name.value)
            newData.append('Description', e.target.desc.value)
            for (let i = 0; i < e.target.imgs.files.length; i++) {
                newData.append("Images", e.target.imgs.files[i])
            }
            this.addUser(newData)
        }
    }
    async addUser(newData) {
        await axios.post(this.api, newData)
        this.get()
    }
    edit() {
        this.form2.onsubmit = async (e) => {
            e.preventDefault()
            let { data } = await axios.get(`${this.api}/${this.idx}`)
            let user = data.data
            let edUser = {
                ...user,
                name: e.target.ename.value,
                description: e.target.edesc.value
            }
            this.editUser(edUser)
        }
    }
    async editUser(edUser) {
        await axios.put(this.api, edUser)
        this.get()
        this.dialog.close()
    }
    img(){
        this.form3.onsubmit=async(e)=>{
            e.preventDefault()
            let newForm=new FormData()
            for(let i=0;i<e.target.fil.files.length;i++){
                newForm.append('Images',e.target.fil.files[i])
            } 
            await axios.post(`${this.api}/${this.idx}/images`,newForm)
            this.get()
            this.dialog2.close()
        }
    }
    async deleteImg(id){
        await axios.delete(`${this.api}/images/${id}`)
        this.get()
    }
    async infoUser(id){
        let {data}=await axios.get(`${this.api}/${id}`)
        let user=data.data
        let img=document.createElement('img')
        let name=document.createElement('h1')
        let desc=document.createElement('p')
        let clbtn=document.createElement('button')
        img.src=`https://to-dos-api.softclub.tj/images/${user.images[0].imageName}`
        name.innerHTML=user.name
        desc.innerHTML=user.description
        clbtn.innerText='Close'
        img.width=180
        img.height=180
        clbtn.onclick=()=>{
            this.dialog3.close()
            this.dialog3.innerHTML=''
        }
        this.dialog3.append(img,name,desc,clbtn)
    }
    async check(id){
        await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`)
        this.get()
    }
    sea(){
        this.search.oninput=async()=>{
            let {data}=await axios.get(`${this.api}?query=${this.search.value}`)
            this.getList(data.data)
        }
    }
    getList(data) {
        this.main.innerHTML = ''
        data.forEach((elem) => {
            let box = document.createElement('div')
            let name = document.createElement('h1')
            let desc = document.createElement('p')
            let btnDelete = document.createElement('button')
            let imgBox = document.createElement('div')
            let btnEdit = document.createElement('button')
            let btnAddImg=document.createElement('button')
            let info=document.createElement('button')
            let inp=document.createElement('input')

            name.innerHTML = elem.name
            desc.innerHTML = elem.description
            btnDelete.innerText = 'Delete'
            imgBox.classList.add('imgBox')
            btnEdit.innerText = 'Edit'
            btnAddImg.innerText='AddImg'
            info.innerText='Info'
            inp.type='checkbox'
            inp.checked=elem.isCompleted
            box.classList.add('box')

            elem.images.forEach((e) => {
                let card = document.createElement('div')
                let img = document.createElement('img')
                let btn = document.createElement('button')

                img.src = `https://to-dos-api.softclub.tj/images/${e.imageName}`
                img.width = 200
                img.height = 200
                img.style.borderRadius='16px'
                btn.innerText = 'Delete'
                card.classList.add('card')
                btn.onclick=()=>{
                    this.deleteImg(e.id)
                }
                card.append(img, btn)
                imgBox.append(card)
            })
            btnDelete.onclick = () => {
                this.deleteUser(elem.id)
            }
            btnEdit.onclick = () => {
                this.dialog.showModal()
                this.form2.ename.value = elem.name
                this.form2.edesc.value = elem.description
                this.idx = elem.id
            }
            btnAddImg.onclick=()=>{
                this.idx=elem.id
                this.dialog2.showModal()
            }
            info.onclick=()=>{
                this.dialog3.showModal()
                this.infoUser(elem.id)
            }
            inp.onclick=()=>{
                this.check(elem.id)
            }
            if(elem.isCompleted){
                name.style.color='red'
            }

            box.append(imgBox, name, desc, btnDelete, btnEdit,btnAddImg,info,inp)
            this.main.append(box)
        })

    }

    //get2

    async get2(){
        let {data}=await axios.get(this.api2)
        this.getCat(data.data)
    }
    async deleteUser2(id){
        await axios.delete(`${this.api2}?id=${id}`)
        this.get2()
    }
    add2(){
        this.f2orm.onsubmit=async(e)=>{
            e.preventDefault()
            let newUser={
                name:e.target.name2.value
            }
            await axios.post(this.api2,newUser)
            this.get2()
            this.f2orm.reset()
        }
    }
    ed(){
        this.q2.onsubmit=async(e)=>{
            e.preventDefault()
            let user={
                id:this.idx2,
                name:e.target.q3.value
            }
            await axios.put(this.api2,user)
            this.get2()
            this.q1.close()
        }
    }
    async qaq(){
        let {data}=await axios.get(`${this.api2}/${this.idx2}`)
        let user=data.data
        let name=document.createElement('p')
        name.innerHTML=user.name
        let close=document.createElement('button')
        close.innerText='Close'
        close.onclick=()=>{
            this.qwq.close()
            this.qwq.innerHTML=''
        }
        this.qwq.append(name,close)
    }
    getCat(data){
        this.main2.innerHTML=''
        data.forEach((e)=>{
            let box=document.createElement('div')
            let name=document.createElement('h1')
            let btnDelete2=document.createElement('button')
            let btnEdit2=document.createElement('button')
            let info2=document.createElement('button')

            name.innerHTML=e.name
            box.classList.add('box2')
            btnDelete2.innerText='Delete'
            btnEdit2.innerText='Edit'
            info2.innerText='Info'
            btnDelete2.onclick=()=>{
                this.deleteUser2(e.id)
            }
            btnEdit2.onclick=()=>{
                this.idx2=e.id
                this.q1.showModal()
                this.q2.q3.value=e.name
            }
            info2.onclick=()=>{
                this.qwq.showModal()
                this.idx2=e.id
                this.qaq()
            }
            box.append(name,btnDelete2,btnEdit2,info2)
            this.main2.append(box)
        })
    }
}

new List('https://to-dos-api.softclub.tj/api/to-dos','https://to-dos-api.softclub.tj/api/categories')