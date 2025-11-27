import { getUser,idx} from "./dom.js";

let api='https://to-dos-api.softclub.tj/api/to-dos'

async function get() {
    try {
        let {data}=await axios.get(api)
        getUser(data.data)
        
    } catch (error) {
        console.log(error);
    }
}

async function deleteUser(id) {
    try {
        await axios.delete(`${api}?id=${id}`)
        get()
    } catch (error) {
        console.log(error);
    }
}
async function addUser(newData) {
    try {
        await axios.post(api,newData)
        get()
    } catch (error) {
        console.log(error);
    }
}
async function edcheck(id) {
    try {
        await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`)
        get()
    } catch (error) {
        console.log(error);
    }
}
async function addImg(newImg) {
    try {
        await axios.post(`${api}/${idx}/images`,newImg)
        get()
    } catch (error) {
        console.log(error);
    }
}
async function delimg(id) {
    try {
        await axios.delete(`${api}/images/${id}`)
        get()
    } catch (error) {
        console.log(error);
    }
}
async function editUser(newUser) {
    try {
        await axios.put(api,newUser)
        get()
    } catch (error) {
        console.log(error);
    }
}


export default get
export {deleteUser,addUser,edcheck,addImg,delimg,editUser}