
getInput = document.getElementById("inpt")

function buttonclick(e) {
    getInput.value += e
}

function equal() {
    getInput.value = eval(getInput.value)
}

function clr() {
    getInput.value = getInput.value.slice(0, -1)

}

function clrAll() {
    getInput.value = "    "
}

