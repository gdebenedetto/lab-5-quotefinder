// alert("Script file successfully accesssed!");

//Event listeners
let authorLinks = document.querySelectorAll("a");
for (authorLink of authorLinks) {
    authorLink.addEventListener("click", getAuthorInfo);
}

async function getAuthorInfo() {
    var myModal = new bootstrap.Modal(document.getElementById('authorModal'));
    myModal.show();
    let url = `/api/author/${this.id}`;
    let response = await fetch(url);
    let data = await response.json();
    console.log(data);
    let authorInfo = document.querySelector("#authorInfo");
    authorInfo.innerHTML = `<h1> ${data[0].firstName}
        ${data[0].lastName} </h1>`;
    authorInfo.innerHTML += `<img src="${data[0].portrait}"
        width="200"><br>`;
    authorInfo.innerHTML += `<p>Date of Birth: ${new Date(data[0].dob).toLocaleDateString('en-US')}</p>`;

    authorInfo.innerHTML += `<p>Date of Death: ${new Date(data[0].dod).toLocaleDateString('en-US')}</p>`;
    authorInfo.innerHTML += `<p>Sex: ${data[0].sex}</p>`;
    authorInfo.innerHTML += `<p>Profession: ${data[0].profession}</p>`;
    authorInfo.innerHTML += `<p>Country: ${data[0].country}</p>`;
    authorInfo.innerHTML += `<p>Biography: ${data[0].biography}</p>`;
}