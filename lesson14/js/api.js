let api='https://to-dos-api.softclub.tj/api/to-dos'
import getUser from"./dom.js"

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

async function addUser(newdata) {
    try {
        await axios.post(api,newdata)
        get()
    } catch (error) {
        console.log(error);
    }
}

async function edStatus(id) {
    try {
        await axios.put(`https://to-dos-api.softclub.tj/completed?id=${id}`)
        get()
    } catch (error) {
        console.log(error);
    }
}

export default get
export {deleteUser,addUser,edStatus}