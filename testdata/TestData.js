const TestData = {
  url: 'https://jstestingacademy.co.in/qa-apps/insurehub/index.html',
  quote: { city: 'Chennai', members: '2', age: '41', smoker: true },
  planId: 'PL04',
  holder: {
    name: 'Saran',
    dob: '1998-07-08',
    email: 'saran@gmail.com',
    mobile: '9087654321',
    pan: 'ABCDE1234F',
    pin: '634566',
    nomineeName: 'Kumar',
    nomineeRelation: 'sibling',
  },
  card: { number: '1234567890123456', cvv: '123' },
  claim: {
    reason: 'Hospitalisation',
    date: '2026-12-10',
    amount: '2500',
    notes: 'Admitted for fever, 2 days in hospital',
  },
  futureClaimDate: '2045-08-09',
};

module.exports = { TestData };
