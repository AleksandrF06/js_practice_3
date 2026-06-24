//"hello".removeVowels() -> "hll"
//"JavaScript".removeVowels() -> "JvScrpt"



String.prototype.removeVowels = function() {
    let vowels = "aeuioAEUIO".split('')
    let str = this.split("")
    let result = []
    for (let i = 0; i < str.length; i++) {
        if (!(vowels.includes(str[i]))) {
            result.push(str[i])
        }
    }
    console.log(result.join(''))
}


"JavaScript".removeVowels()