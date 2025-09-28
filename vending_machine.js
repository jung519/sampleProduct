/**
 * 최초 실행 함수 - main()
 */

// 최초 실행 함수
function main() {
  console.log('* 캔음료 자판기 시뮬레이션 *')

  // 자판기 초기화
  initializeVendingMachine()

  // 전원 on
  powerOn()

  // 돈 투입
  insertMoney(2000)

  // 음료 선택
  selectDrink('콜라')

  // 잔돈 반환
  returnChange()

  // 전원 off
  powerOff()

  console.log('=== 캔음료 자판기 시뮬레이션 종료 ===')
}

// 자판기 상태를 관리하는 객체
const vendingMachineState = {
  isOn: false,
  insertedMoney: 0,
  drinks: {
    콜라: { stock: 0, price: 0 },
    사이다: { stock: 0, price: 0 },
    환타: { stock: 0, price: 0 },
    물: { stock: 0, price: 0 },
    커피: { stock: 0, price: 0 },
  },
}

// 전원 on/off
function powerOn() {
  vendingMachineState.isOn = true
  console.log('자판기가 켜졌습니다.')
}
function powerOff() {
  vendingMachineState.isOn = false
  console.log('자판기가 꺼졌습니다.')
}

// 돈 투입
function insertMoney(amount) {
  if (!vendingMachineState.isOn) {
    console.log('자판기가 꺼져있습니다. 전원을 켜주세요.')
    return
  }

  if (amount <= 0) {
    console.log('올바른 금액을 투입해주세요.')
    return
  }

  vendingMachineState.insertedMoney += amount
  console.log(`${amount}원이 투입되었습니다. 총 투입금액: ${vendingMachineState.insertedMoney}원`)
}

// 음료 선택
function selectDrink(drinkName) {
  if (!vendingMachineState.isOn) {
    console.log('자판기가 꺼져있습니다.')
    return
  }

  if (!vendingMachineState.drinks[drinkName].price) {
    console.log('존재하지 않는 음료입니다.')
    return
  }

  const drink = vendingMachineState.drinks[drinkName]

  // 음료 재고 확인
  if (drink.stock <= 0) {
    console.log(`${drinkName}이(가) 품절되었습니다.`)
    return
  }

  if (vendingMachineState.insertedMoney < drink.price) {
    console.log(`금액이 부족합니다. ${drink.price - vendingMachineState.insertedMoney}원이 더 필요합니다.`)
    return
  }

  // 음료 구매 처리
  vendingMachineState.insertedMoney -= drink.price
  drink.stock--

  console.log(`${drinkName}이(가) 나왔습니다!\n남은 금액: ${vendingMachineState.insertedMoney}원`)
}

// 잔돈 반환
function returnChange() {
  if (!vendingMachineState.isOn) {
    console.log('자판기가 꺼져있습니다.')
    return
  }

  const change = vendingMachineState.insertedMoney
  vendingMachineState.insertedMoney = 0

  if (change > 0) {
    console.log(`잔돈 ${change}원이 반환되었습니다.`)
  } else {
    console.log('반환할 잔돈이 없습니다.')
  }
}

// 자판기 초기화 함수
function initializeVendingMachine() {
  vendingMachineState.isOn = false
  vendingMachineState.insertedMoney = 0
  vendingMachineState.drinks = {
    콜라: { stock: 5, price: 1500 },
    사이다: { stock: 3, price: 1500 },
    환타: { stock: 4, price: 1200 },
    물: { stock: 10, price: 800 },
    커피: { stock: 2, price: 2000 },
  }

  console.log('=== 자판기가 초기화되었습니다. ===')
}

// main 함수 실행
main()
