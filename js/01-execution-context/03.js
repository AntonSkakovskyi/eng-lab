var x = 10;

function first () {
    console.log(x)
}

function second () {
    var x = 15
    first()
}

second()
