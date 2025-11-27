

class Person {
    constructor(data) {
        this.data = data
        this.box = document.querySelector('.box')
        this.renderData()
        this.form = document.querySelector('.form')
        this.addUser()
        this.dialog = document.querySelector('.dialog')
        this.ename = document.querySelector('.ename')
        this.save = document.querySelector('.save')
        this.edit()
        this.idx=null
    }
    renderData() {
        this.box.innerHTML = ''
        this.data.forEach((e) => {
            let div = document.createElement('div')
            let name = document.createElement('h1')
            let btnDelete = document.createElement('button')
            let inp = document.createElement('input')
            let btnEdit = document.createElement('button')

            name.innerHTML = e.name
            btnDelete.innerText = 'Delete'
            inp.type = 'checkbox'
            inp.checked = e.status
            btnEdit.innerText = 'Edit'
            btnDelete.onclick = () => {
                this.deleteUser(e.id)
            }
            inp.onclick = () => {
                this.check(e)
            }
            btnEdit.onclick = () => {
                this.dialog.showModal()
                this.ename.value=e.name
                this.idx=e.id
            }
            if (e.status) {
                name.style.color = 'red'
            }

            div.append(name, btnDelete, inp, btnEdit)
            this.box.append(div)
        })
    }
    deleteUser(id) {
        this.data = this.data.filter((e) => e.id != id)
        this.renderData()
    }
    addUser() {
        this.form.onsubmit = (e) => {
            e.preventDefault()
            let newUser = {
                name: this.form.name.value,
                id: new Date().getTime,
                status: false
            }
            this.data.push(newUser)
            this.renderData()
        }
    }
    check(e) {
        this.deleteUser(e.id)
        let newUser = {
            ...e,
            status: !e.status
        }
        this.data.push(newUser)
        this.renderData()
    }
    edit() {
        this.save.onclick = () => {
            this.deleteUser(this.idx)
            let Newuser = {
                ...this.data.this.idx,
                name: this.ename
            }
            this.data.push(Newuser)
            this.renderData()
        }
    }
}

new Person([
    { id: 1, name: "dog", status: true },
    { id: 2, name: "cat", status: false }
])