const url = "https://68f3937ffd14a9fcc4292d57.mockapi.io/Roma"
let tbody = document.querySelector(".tbody")
let add = document.querySelector(".add")
let modaladd = document.querySelector(".modaladd")
let modaledit = document.querySelector(".modaledit")
let formadd = document.querySelector(".formadd")
let formedit = document.querySelector(".formedit")
let search = document.querySelector(".search")
let select = document.querySelector(".select")
let closes=document.querySelector(".closes")
let idx = null




async function getUser() {
    try {
        let { data } = await axios.get(url)
        displayUser(data)
    } catch (error) {
        console.error(error);

    }
}

// delete


async function deleteUser(id) {
    try {
        let { data } = await axios.delete(`${url}/${id}`)
        getUser()
    } catch (error) {
        console.error(error);
    }

}


// add


add.onclick = () => {
    modaladd.showModal()
}


formadd.onsubmit = (event) => {
    event.preventDefault()
    let addnew = {
        name: formadd["nameadd"].value,
        age: formadd["ageadd"].value,
        status: formadd["selectadd"].value == "active"
    }
    Newuser(addnew)
    formadd.reset()
    modaladd.close()
}


async function Newuser(addnew) {
    try {
        let { data } = await axios.post(url, addnew)
        getUser()
    } catch (error) {
        console.error(error);
    }
}
closes.onclick=()=>{
    modaladd.close()
}

// edit

formedit.onsubmit = (event) => {
    event.preventDefault()
    let editUser = {
        name: formedit["nameedit"].value,
        age: formedit["ageedit"].value,
        status: formedit["selectedit"].value == "active"
    }
    Editnew(idx, editUser)
    modaledit.close()
}



async function Editnew(idx, editUser) {
    try {
        let { data } = await axios.put(`${url}/${idx}`, editUser)
        getUser()
    } catch (error) {
        console.error(error);

    }
}

// search

search.oninput = async () => {
    try {
        let { data } = await axios.get(`${url}?name=${search.value}`)
        displayUser(data)
    } catch (error) {
        console.error(error);
    }
}


// select


select.onchange = async () => {
    try {
        if (select.value == "All") {
            getUser()
        }
        else {

            let SelectValue=select.value=="active"
            let { data } = await axios.get(`${url}?status=${SelectValue}`)
            displayUser(data)
            console.log(data);
            
        }
    } catch (error) {
    console.error(error);
    }
}



















function displayUser(data) {
    tbody.innerHTML = ""
    data.forEach(elem => {
        let tr = document.createElement("tr")
        let name = document.createElement("td")
        name.innerHTML = elem.name
        if (elem.status == true) {
            name.style.textDecoration = "none"
        }
        else {
            name.style.textDecoration = "line-through"
        }
        let age = document.createElement("td")
        age.innerHTML = elem.age
        let status = document.createElement("td")
        status.innerHTML = elem.status ? "active" : "inactive"
        status.classList.add(elem.status ? "active" : "inactive")
        let td1 = document.createElement("td")
        let deletebtn = document.createElement("button")
        deletebtn.innerHTML = "delete"
        deletebtn.classList.add("delete")
        let edit = document.createElement("button")
        edit.textContent = "edit"
        edit.classList.add("edit")
        let chec = document.createElement("input")
        chec.type = "checkbox"
        chec.classList.add("chec")
        chec.checked = elem.status
        chec.onclick = () => {
            elem.status = !elem.status
            Editnew(elem.id, elem)
        }
        td1.append(deletebtn, edit, chec)
        tr.append(name, age, status, td1)
        tbody.append(tr)
        deletebtn.onclick = () => {
            deleteUser(elem.id)
        }

        edit.onclick = () => {
            idx = elem.id
            formedit["nameedit"].value = elem.name,
                formedit["ageedit"].value = elem.age,
                formedit["selectedit"].value ? "active" : "inactive"
            modaledit.showModal()
        }

    });
}

getUser()


