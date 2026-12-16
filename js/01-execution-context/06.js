var counter = 0

function recursion (){
    counter++;
    recursion ()
}

try{
    recursion()
} catch (e){
    console.log(e)
    console.log("calls:", counter)
}
