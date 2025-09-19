function sov(ms) {
    console.log("Skab nyt promise")
    const prom = new Promise(dummyFunction => setTimeout(() => { dummyFunction() }, ms))
    return prom;
}

console.log("start")

async function doSomethingAsync() {
    console.log("1111 før sov")
    let prm = await sov(3000); //sov 3 sekunder
    console.log("1111 færdig med at sove")
    console.log(prm)
}

doSomethingAsync()

console.log("slut")
