function calc(price, d) {
  var res = price - price * d / 100
  return res
}

function total(items) {
  var t = 0
  for (var i = 0; i < items.length; i++) {
    t = t + items[i]
  }
  return t
}

console.log(calc(100, 20))
console.log(total([10, 20, 30]))

module.exports = { calc, total }
