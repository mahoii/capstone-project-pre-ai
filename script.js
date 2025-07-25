let buttons = document.getElementsByClassName('nav');
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('mouseover', function() {
        this.style.opacity = '0.5';
    });
    buttons[i].addEventListener('mouseout', function() {
        this.style.opacity = '1';
    });
}


let sydneyChange = document.getElementById('sydney')
let kamariChange = document.getElementById('kamari')
let ericChange = document.getElementById('eric')
let aydenChange = document.getElementById('ayden')

let changeTitle = document.getElementById('main-title')
let changeHome = document.getElementById('home')
let changeImage = document.getElementById('image')
let changeDesc = document.getElementById('main-desc', 'main-desc2')

sydneyChange.onclick = function() {
    changeTitle.textContent = 'Sydney'
    changeHome.textContent = 'Sydney'
    changeImage.src = 'placeholder.png'
    changeDesc.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."
}

kamariChange.onclick = function() {
    changeTitle.textContent = 'Kamari'
    changeHome.textContent = 'Kamari'
    changeImage.src = 'kamari.jpg'
    changeDesc.textContent = "I'm from Brooklyn, New York, and I'm an aspiring software engineer."
}

ericChange.onclick = function() {
    changeTitle.textContent = 'Eric'
    changeHome.textContent = 'Eric'
    changeImage.src = 'placeholder.png'
    changeDesc.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."

}

aydenChange.onclick = function() {
    changeTitle.textContent = 'Ayden'
    changeHome.textContent = "Ayden"
    changeImage.src = 'placeholder.png'
    changeDesc.textContent = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."

}