function sov(ms) {
    return new Promise(resolve =>
        setTimeout(() => resolve(`Slept for ${ms}ms`), ms)
    );
}

async function doSomethingAsync() {
    console.log("Before sleep");
    let prm = await sov(3000);
    console.log("After sleep");
    console.log(prm); // "Slept for 3000ms"
}

doSomethingAsync();

