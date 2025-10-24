import { formatCurrency } from '../scripts/utils/money.js';


console.log('convert cents into dollar');

if (formatCurrency(2095) === '20.95') {
  console.log('passed')
} else {
  console.log('failed');
};

console.log('Work with zero');

if (formatCurrency(0) === '0.00') {
  console.log('passed')
} else {
  console.log('failed');
}

if (formatCurrency(2000.5) === '20.01') {
  console.log('passed')

} else {
  console.log('failed');
}

console.log('round up to the nearest cent');

if (formatCurrency(20004) === '200.04') {
  console.log('passed');
} else {
  console.log('failed');
}


const testCases = [
  { input: 100, expected: '1.00' },
  { input: 2500, expected: '25.00' },
  { input: 1999, expected: '19.99' },
  { input: 20004, expected: '200.04' },
  { input: 20004.6, expected: '200.05' },
  { input: 0, expected: '0.00' },
  { input: 999999, expected: '9999.99' }
];

// Run all tests
let passed = 0;

testCases.forEach(({ input, expected }, index) => {
  const result = formatCurrency(input);
  if (result === expected) {
    console.log(`✅ Test ${index + 1} passed: formatCurrency(${input}) = ${result}`);
    passed++;
  } else {
    console.error(`❌ Test ${index + 1} failed: Expected ${expected}, got ${result}`);
  }
});

console.log(`\n${passed}/${testCases.length} tests passed`);



