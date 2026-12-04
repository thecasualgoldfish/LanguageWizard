function changeColor() {
    let theme = localStorage.getItem("theme") ?? "white";
    let body = document.querySelector("#body");

    if (theme == "white") {
        body.style.backgroundColor = "whitesmoke";
        body.style.color = "black";
        if (button) {
            let click = document.querySelector("#game-button");
            click.style.color = "black";
            click.style.backgroundColor = "whitesmoke";
        }
        else if (quiz) {
            let options = document.querySelectorAll(".text");
            let buttons = document.querySelectorAll(".button");
            options.forEach((option) => {
                option.style.color = "black";
            })
            buttons.forEach((button) => {
                button.style.backgroundColor = "whitesmoke";
            })
        }
    }

    else {
        body.style.backgroundColor = "#1e1c1c";
        body.style.color = "whitesmoke";
        if (button) {
            let click = document.querySelector("#game-button");
            click.style.color = "whitesmoke";
            click.style.backgroundColor = "black";
        }
        if (quiz) {
            let options = document.querySelectorAll(".text");
            let buttons = document.querySelectorAll(".button");
            let again = document.querySelector("#again");
            let no = document.querySelector("#nothanks");
            again.style.backgroundColor = "black";
            again.style.color = "whitesmoke";
            no.style.backgroundColor = "black";
            no.style.color = "whitesmoke";
            options.forEach((option) => {
                option.style.color = "whitesmoke";
            })
            buttons.forEach((button) => {
                button.style.backgroundColor = "black";
            })

        }
    }
}