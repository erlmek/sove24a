function sov(ms) {
    console.log("Skab nyt promise")
    const prom = new Promise(dummyFunction => setTimeout(() => { dummyFunction() }, ms))
    return prom;
}

console.log("start")

let prm = sov(5000).then( () => {
    console.log("har sovet")
    console.log("vi er klar til at fortsætte")
})

console.log(prm)
console.log("slut")
