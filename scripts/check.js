const SEED = "709534"

function hash(str) {
    let h = 2166136261
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i)
        h = Math.imul(h, 16777619)
    }
    return h >>> 0
}

function makeKey(seed, i) {
    const h = hash(seed + ":" + i)
    return (h % 1000000000).toString(16).toUpperCase()
}

function isValidKey(input) {
    input = (input || "").toUpperCase()

    for (let i = 0; i < 1000; i++) {
        if (makeKey(SEED, i) === input) {
            return true
        }
    }
    return false
}

(function () {
    const auth = sessionStorage.getItem("auth")

    if (!auth || !isValidKey(auth)) {
        window.location.href = "index.html"
    }
})()