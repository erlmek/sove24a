console.log("Start")

function myCallback() {
    console.log("På et tidspunkt kommer vi herind")
    console.log("Det er anden parameter der bestemmer")
}

setTimeout(myCallback, 3000);

console.log("Slut");


setTimeout(()=>{
    console.log("På et tidspunkt kommer vi herind")
    console.log("Det er anden parameter der bestemmer")
}, 2000)




