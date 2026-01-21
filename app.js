const url = 'https://rickandmortyapi.com/api/character/'
const container = document.querySelector('.container')
const details = document.querySelector('.details')
const inputSearch = document.querySelector('#inputSearch')
const modalData = document.getElementById('modal-data')

const getData = (url) => fetch(url).then(response => response.json())

const createCard = (character) => {
    const div = document.createElement('div')
    const html = `
        <img src="${character.image}" alt="${character.name}">
        <h2>${character.name}</h2>
        <button class="btn" data-id="${character.id}">Detalles</button>
    `
    div.className = 'card'
    div.innerHTML = html
    return div
}

window.swichInvisible = () => {
    container.classList.toggle('invisible')
    details.classList.toggle('invisible')
}

const searchById = (e) => {
    if (e.target.classList.contains('btn')) {
        const id = e.target.getAttribute("data-id")
        
        getData(url + id)
            .then(character => {
                const html = `
                    <img src="${character.image}" alt="${character.name}" style="width:100%; border-radius:10px; margin-bottom:15px;">
                    <h2>${character.name}</h2>
                    <div style="text-align: left; margin-top: 10px;">
                        <p><strong>Género:</strong> ${character.gender}</p>
                        <p><strong>Estado:</strong> ${character.status}</p>
                        <p><strong>Ubicación:</strong> ${character.location.name}</p>
                        <p><strong>Origen:</strong> ${character.origin.name}</p>
                    </div>
                `
                modalData.innerHTML = html
                swichInvisible()
            })
            .catch(err => console.error(err))
    }
}

const searchByName = () => {
    const name = inputSearch.value
    if(name) {
        getData(url + '?name=' + name)
            .then(data => {
                if (data.results) {
                    container.innerHTML = ''
                    data.results.forEach(character => {
                        container.appendChild(createCard(character))
                    })
                }
            })
            .catch(err => console.log(err))
    }
}

const page = Math.round(Math.random() * 42)
getData(url + '?page=' + page)
    .then(data => {
        data.results.forEach(character => {
            container.appendChild(createCard(character))
        })
    })
    .catch(er => console.log(er))

container.addEventListener('click', searchById)