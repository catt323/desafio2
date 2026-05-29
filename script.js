


function mostrarDatos(name, email, phone) {
    const contenedorPost = document.querySelector('#posts')
    const desordenadaLista = document.createElement('ul')
    const itemLista = document.createElement('li')
    itemLista.textContent = `nombre: ${name} - correo: ${email} telefono: ${phone}` 
    desordenadaLista.appendChild(itemLista)
    contenedorPost.appendChild(desordenadaLista) 
}


async function fetchposts(){
    try{
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/1`)
        const datos = await response.json()
        mostrarDatos(datos.name, datos.email, datos.phone)
    } catch (error){
        console.log(error)
    }
}

const boton = document.getElementById('btnMostrar')
boton.addEventListener('click', () => {
    fetchposts()
})