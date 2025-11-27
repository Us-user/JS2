class Card {
    constructor(api) {
        this.main = document.querySelector('.main')
        this.API = api
        this.get()
        this.form = document.querySelector('.form')
        this.add()
        this.dialog=document.querySelector('.dialog')
        this.form2=document.querySelector('.form2')
        this.addImg()
        this.idx=0
        this.dialog2=document.querySelector('.dialog2')
        this.form3=document.querySelector('.form3')
        this.EditUser()
        this.dialog3=document.querySelector('.dialog3')
    }
    async get() {
        let { data } = await axios.get(this.API)
        this.getlist(data.data)
    }
    async deleteUser(id) {
        await axios.delete(`${this.API}?id=${id}`)
        this.get()
    }
    add() {
        this.form.onsubmit = (e) => {
            e.preventDefault()
            let newUser = new FormData()
            newUser.append('Name', e.target.name.value)
            newUser.append('Description', e.target.desc.value)
            for (let i = 0; i < e.target.imgs.files.length; i++) {
                newUser.append('Images', e.target.imgs.files[i])
            }
            this.addUser(newUser)
        }
    }
    async addUser(newUser) {
        await axios.post(this.API, newUser)
        this.get()
    }
    async check(id){
        await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`)
        this.get()
    }
    async deleteImg(id){
        await axios.delete(`https://to-dos-api.softclub.tj/api/to-dos/images/${id}`)
        this.get()
    }
    addImg(){
        this.form2.onsubmit=(e)=>{
            e.preventDefault()
            let newImg=new FormData()
            for(let i=0;i<e.target.aimg.files.length;i++){
                newImg.append('Images',e.target.aimg.files[i])
            }
            this.Addava(newImg)
        }
    }
    async Addava(newImg){
        try {
            await axios.post(`${this.API}/${this.idx}/images`,newImg)
            this.get()
            this.dialog.close()
        } catch (error) {
            console.log(error);
        }
    }
    EditUser(){
        this.form3.onsubmit=async(e)=>{
            e.preventDefault()
            let {data}=await axios.get(`${this.API}/${this.idx}`)
            let user=data.data
            let newUser={
                ...user,
                name:this.form3.ename.value,
                description:this.form3.edesc.value
            }
            this.edaduser(newUser)
        }
    }
    async edaduser(newUser){
        await axios.put(`${this.API}`,newUser)
        this.get()
        this.dialog2.close()
    }
    async infoUser(id){
        let {data}=await axios.get(`${this.API}/${id}`)
        let user=data.data

        let img=document.createElement('img')
        let name=document.createElement('h1')
        let desc=document.createElement('p')
        let close=document.createElement('button')
        img.src=`https://to-dos-api.softclub.tj/images/${user.images[0].imageName}`
        name.innerHTML=user.name
        desc.innerHTML=user.description
        close.innerText='Close'
        close.onclick=()=>{
            this.dialog3.close()
            this.dialog3.innerHTML=''
        }
        this.dialog3.append(img,name,desc,close)
    }
    getlist(list) {
        this.main.innerHTML = ''
        list.forEach((elem) => {
            let box = document.createElement('div')
            let name = document.createElement('h1')
            let desc = document.createElement('p')
            let imgBox = document.createElement('div')
            let btnDelete = document.createElement('button')
            let inp=document.createElement('input')
            let btnaddImg=document.createElement('button')
            let btnEdit=document.createElement('button')
            let btnInfo=document.createElement('button')

            name.innerHTML = elem.name
            desc.innerHTML = elem.description
            box.classList.add('box')
            btnDelete.innerText = 'Delete'
            imgBox.classList.add('imgBox')
            inp.type='checkbox'
            inp.checked=elem.isCompleted
            btnaddImg.innerText='AddImage'
            btnEdit.innerText='Edit'
            btnInfo.innerHTML='Info'
            
            elem.images.forEach((e) => {
                let card = document.createElement('div')
                let img = document.createElement('img')
                let btn = document.createElement('button')

                img.src = `https://to-dos-api.softclub.tj/images/${e.imageName}`
                btn.innerText = 'Delete'
                img.width = 200
                img.height = 200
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
            inp.onclick=()=>{
                this.check(elem.id)
            }
            if(elem.isCompleted){
                name.style.color='red'
            }
            btnaddImg.onclick=()=>{
                this.dialog.showModal()
                this.idx=elem.id
            }
            btnEdit.onclick=()=>{
                this.dialog2.showModal()
                this.form3.ename.value=elem.name
                this.form3.edesc.value=elem.description
                this.idx=elem.id
            }
            btnInfo.onclick=()=>{
                this.infoUser(elem.id)
                this.dialog3.showModal()
            }

            box.append(imgBox, name, desc, btnDelete,btnaddImg,btnEdit,btnInfo,inp)
            this.main.append(box)
        })
    }

}

new Card('https://to-dos-api.softclub.tj/api/to-dos')