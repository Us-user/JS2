class List {
    constructor(api) {
        this.api = api
        this.main = document.querySelector('.main')
        this.form = document.querySelector('.form')
        this.dialog = document.querySelector('.dialog')
        this.dialog2 = document.querySelector('.dialog2')
        this.dialog3 = document.querySelector('.dialog3')
        this.form2 = document.querySelector('.form2')
        this.form3 = document.querySelector('.form3')
        this.search=document.querySelector('.search')
        this.idx = 0
        this.get()
        this.add()
        this.edit()
        this.addImg()
        this.sea()

    }
    async get() {
        try {
            let { data } = await axios.get(this.api)
            this.getList(data.data)
        } catch (error) {
            console.log(error);
        }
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
        await axios.post(`${this.api}`, newData)
        this.get()
    }
    async deleteImg(id) {
        await axios.delete(`https://to-dos-api.softclub.tj/api/to-dos/images/${id}`)
        this.get()
    }
    edit() {
        this.form2.onsubmit = async (e) => {
            e.preventDefault()
            let { data } = await axios.get(`${this.api}/${this.idx}`)
            let user = data.data
            let newUser = {
                ...user,
                name: this.form2.ename.value,
                description: this.form2.edesc.value
            }
            this.editUser(newUser)
        }
    }
    async editUser(newUser) {
        await axios.put(`${this.api}`, newUser)
        this.get()
        this.dialog.close()

    }
    addImg(){
        this.form3.onsubmit=(e)=>{
            e.preventDefault()
            let newImg=new FormData()
            for(let i=0;i<e.target.afile.files.length;i++){
                newImg.append('Images',e.target.afile.files[i])
            }
            this.asyncAdd(newImg)
        }
    }
    async asyncAdd(newImg){
        await axios.post(`https://to-dos-api.softclub.tj/api/to-dos/${this.idx}/images`,newImg)
        this.get()
        this.dialog2.close()
    }
    async infoUser(id){
        this.dialog3.showModal()
        let {data}=await axios.get(`${this.api}/${id}`)
        let user=data.data
        let img=document.createElement('img')
        let name=document.createElement('h1')
        let desc=document.createElement('p')
        let close=document.createElement('button')
        img.src=`https://to-dos-api.softclub.tj/images/${user.images[0].imageName}`
        name.innerHTML=user.name
        img.width=200
        close.innerText='close'
        desc.innerHTML=user.description
        close.onclick=()=>{
            this.dialog3.close()
            this.dialog3.innerHTML=''
        }
        this.dialog3.append(img,name,desc,close)
    }
    async check(id){
        await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`)
        this.get()
    }
    sea(){
        this.search.oninput=async()=>{
            let {data}=await axios.get(`${this.api}?query=${this.search.value.trim()}`)
            this.getList(data.data)
        }
    }
    getList(data) {
        this.main.innerHTML = ''
        data.forEach((elem) => {
            let box = document.createElement('div')
            let name = document.createElement('h1')
            let desc = document.createElement('p')
            let imgBox = document.createElement('div')
            let btnDelete = document.createElement('button')
            let btnEdit = document.createElement('button')
            let btnAddImg=document.createElement('button')
            let btnInfo=document.createElement('button')
            let inp=document.createElement('input')

            name.innerHTML = elem.name
            desc.innerHTML = elem.description
            box.classList.add('box')
            imgBox.classList.add('imgBox')
            btnDelete.innerText = 'Delete'
            btnEdit.innerText = 'Edit'
            btnAddImg.innerText='AddImg'
            btnInfo.innerText='Info'
            inp.type='checkbox'
            inp.checked=elem.isCompleted

            elem.images.forEach((e) => {
                let img = document.createElement('img')
                let card = document.createElement('div')
                let btn = document.createElement('button')
                img.src = `https://to-dos-api.softclub.tj/images/${e.imageName}`
                img.width = 160
                img.height = 160
                btn.innerText = 'Delete'
                card.classList.add('card')
                btn.onclick = () => {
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
                this.dialog2.showModal()
                this.idx=elem.id
            }
            btnInfo.onclick=()=>{
                this.infoUser(elem.id)
            }
            inp.onclick=()=>{
                this.check(elem.id)
            }
            if(elem.isCompleted){
                name.style.color='red'
            }


            box.append(imgBox, name, desc, btnDelete, btnEdit,btnAddImg,btnInfo,inp)
            this.main.append(box)
        })

    }
}

new List('https://to-dos-api.softclub.tj/api/to-dos')