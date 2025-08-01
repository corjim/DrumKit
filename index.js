for (let i = 0; i < document.querySelectorAll('.drum').length; i++) {
    console.log(i)
    document.querySelectorAll('.drum')[i].addEventListener("click", function () {
        const buttonInnerHTML = this.innerHTML;

        makeSound(buttonInnerHTML);
        buttonAnimation(buttonInnerHTML);
    })

}

// This will allow us to play sounds when the user presses the keys without directly involving the buttons in the HTML

document.addEventListener("keypress", function (event) {
    makeSound(event.key);
    buttonAnimation(event.key);
})
// document.addEventListener("keypress", function (evt) {
//     console.log(evt.key);
//     const eventKey = evt.key;
//     switch (eventKey) {
//         case "w":
//             const audio = new Audio("./sounds/tom-1.mp3");
//             audio.play();
//             break;
//         case "a":
//             const audio1 = new Audio("./sounds/tom-2.mp3");
//             audio1.play();
//             break;
//         case "s":
//             const audio2 = new Audio("./sounds/tom-3.mp3");
//             audio2.play();
//             break;
//         case "d":
//             const audio3 = new Audio("./sounds/tom-4.mp3");
//             audio3.play();
//             break;
//         case "j":
//             const audio4 = new Audio("./sounds/snare.mp3");
//             audio4.play();
//             break;
//         case "k":
//             const audio5 = new Audio("./sounds/crash.mp3");
//             audio5.play();
//             break;
//         case "l":
//             const audio6 = new Audio("./sounds/kick-bass.mp3");
//             audio6.play();
//             break;
//         default:
//             console.log(eventKey);
//     };
// })

// Lesson about callback functions using event listeners
// Callback function is a function that is passed as an argument to another function
// This allows the first function to call the second function at a later time
// Example of a callback function


// this function basically controlas all the switch cases.
function makeSound(eventKey) {
    switch (eventKey) {
        case "w":
            const audio = new Audio("./sounds/tom-1.mp3");
            audio.play();
            break;
        case "a":
            const audio1 = new Audio("./sounds/tom-2.mp3");
            audio1.play();
            break;
        case "s":
            const audio2 = new Audio("./sounds/tom-3.mp3");
            audio2.play();
            break;
        case "d":
            const audio3 = new Audio("./sounds/tom-4.mp3");
            audio3.play();
            break;
        case "j":
            const audio4 = new Audio("./sounds/snare.mp3");
            audio4.play();
            break;
        case "k":
            const audio5 = new Audio("./sounds/crash.mp3");
            audio5.play();
            break;
        case "l":
            const audio6 = new Audio("./sounds/kick-bass.mp3");
            audio6.play();
            break;
        default:
            console.log(eventKey);
    };
}

// function that adds animation to the button that was pressed
function buttonAnimation(currentKey) {
    const activeButton = document.querySelector("." + currentKey);
    activeButton.classList.add("pressed");

    setTimeout(function () {
        activeButton.classList.remove("pressed");
    }, 100);
}

const anotherEventListener = function (typeOfEvent, callBack) {
    let eventThatHappen = {
        eventType: "keypress",
        key: "k",
        location: 99
    }

    if (eventThatHappen.eventType === typeOfEvent) {
        callBack(eventThatHappen)
    }
}

anotherEventListener("keypress", function (evt) {
    console.log(evt)
})