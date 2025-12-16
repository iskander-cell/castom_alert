const button = document. getElementById('button')

const customAlert = (massage) => {
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    document.body.append(overlay);

    const contentDiv = document.createElement('div');
    contentDiv.className = 'content';
    overlay.append(contentDiv);

    const massageH1 = document.createElement('h1')
    massageH1.textContent = massage;
    contentDiv.append(massage)

    const closeButton = document.createElement('button')
    closeButton.className = 'closeBtn'
    closeButton.textContent = 'Ok'
    contentDiv.append(closeButton)

    closeButton.addEventListener('click', () => {
        overlay.remove();
})
    overlay.addEventListener('click', (event) => {
        if (event.target.className === 'overlay'){
            overlay.remove();
        }
    })
button.addEventListener('click', () => {
    customAlert('learn frontend!')
})

button2.addEventListener('click', () =>{
    customAlert('do hwork!')
})

button3.addEventListener('click', () =>{
    customAlert('go to sleep!')
})
}
button.addEventListener('click', () => {
    customAlert('Leart frontend');

})
 