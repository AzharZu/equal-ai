const versions={v2:require('./equal-v2.js').check,v3:require('./equal-v3.js').check,v4:require('../docs/equal.js').check};const cases={
  "en": [
    [
      "The nominal interest rate is not 15%.",
      0,
      "unclear"
    ],
    [
      "APR is 20%, but the annual interest rate is not specified.",
      0,
      "unclear"
    ],
    [
      "You pay 15% in interest annually.",
      0,
      "specified"
    ],
    [
      "APR ranges from 17% to 20%.",
      1,
      "specified"
    ],
    [
      "Additional fees are 2,000 KZT.",
      2,
      "specified"
    ],
    [
      "Additional fees are not zero.",
      2,
      "unclear"
    ],
    [
      "The loan term is 12 months; APR is unknown.",
      3,
      "specified"
    ],
    [
      "You have a year to pay it back.",
      3,
      "specified"
    ],
    [
      "Late-payment penalties: 0.5% daily.",
      4,
      "specified"
    ],
    [
      "Late-payment penalties may apply (loan amount 100,000 KZT).",
      4,
      "unclear"
    ],
    [
      "Total amount repayable is 120,000 KZT.",
      5,
      "specified"
    ],
    [
      "Total repayment amount depends on your loan.",
      5,
      "unclear"
    ],
    [
      "No service fees, but there may be other charges.",
      2,
      "unclear"
    ],
    [
      "The nominal interest rate is 12%, APR is unknown.",
      1,
      "unclear"
    ],
    [
      "Borrow 100,000 KZT and pay back 120,000 KZT altogether.",
      5,
      "specified"
    ]
  ],
  "ru": [
    [
      "Номинальная ставка не 15%.",
      0,
      "unclear"
    ],
    [
      "ГЭСВ 20%, но номинальная ставка не указана.",
      0,
      "unclear"
    ],
    [
      "За год начисляется 15 процентов по номинальной ставке.",
      0,
      "specified"
    ],
    [
      "ГЭСВ от 17% до 20%.",
      1,
      "specified"
    ],
    [
      "Комиссия составляет 2 000 тенге.",
      2,
      "specified"
    ],
    [
      "Комиссия не равна нулю.",
      2,
      "unclear"
    ],
    [
      "Срок кредита 12 месяцев; ГЭСВ неизвестна.",
      3,
      "specified"
    ],
    [
      "На возврат денег даётся один год.",
      3,
      "specified"
    ],
    [
      "Пеня составляет 0,5% в день.",
      4,
      "specified"
    ],
    [
      "Штраф за просрочку возможен (сумма займа 100 000 тенге).",
      4,
      "unclear"
    ],
    [
      "Общая сумма выплат 120 000 тенге.",
      5,
      "specified"
    ],
    [
      "Общая сумма выплат зависит от суммы займа.",
      5,
      "unclear"
    ],
    [
      "Без комиссии за выдачу, но возможны другие сборы.",
      2,
      "unclear"
    ],
    [
      "Номинальная ставка 12%, ГЭСВ неизвестна.",
      1,
      "unclear"
    ],
    [
      "Берёте 100 000 тенге, возвращаете в итоге 120 000 тенге.",
      5,
      "specified"
    ]
  ],
  "kk": [
    [
      "Номиналды пайыздық мөлшерлеме 15% емес.",
      0,
      "unclear"
    ],
    [
      "ЖТСМ 20%, бірақ номиналды пайыздық мөлшерлеме көрсетілмеген.",
      0,
      "unclear"
    ],
    [
      "Номиналды пайыздық мөлшерлеме жылына 15 пайыз.",
      0,
      "specified"
    ],
    [
      "ЖТСМ 17%-дан 20%-ға дейін.",
      1,
      "specified"
    ],
    [
      "Қосымша комиссия 2 000 теңге.",
      2,
      "specified"
    ],
    [
      "Комиссия нөл емес.",
      2,
      "unclear"
    ],
    [
      "Несие мерзімі 12 ай; ЖТСМ белгісіз.",
      3,
      "specified"
    ],
    [
      "Қарызды бір жыл ішінде қайтарасыз.",
      3,
      "specified"
    ],
    [
      "Өсімпұл күніне 0,5%.",
      4,
      "specified"
    ],
    [
      "Өсімпұл болуы мүмкін (несие сомасы 100 000 теңге).",
      4,
      "unclear"
    ],
    [
      "Жалпы өтеу сомасы 120 000 теңге.",
      5,
      "specified"
    ],
    [
      "Жалпы өтеу сомасы несиеге байланысты.",
      5,
      "unclear"
    ],
    [
      "Несие беру комиссиясы жоқ, бірақ басқа алымдар болуы мүмкін.",
      2,
      "unclear"
    ],
    [
      "Номиналды пайыздық мөлшерлеме 12%, ЖТСМ белгісіз.",
      1,
      "unclear"
    ],
    [
      "100 000 теңге аласыз, барлығы 120 000 теңге қайтарасыз.",
      5,
      "specified"
    ]
  ]
};for(const [version,check] of Object.entries(versions)){let out={};for(const [lang,rows] of Object.entries(cases)){let tp=0,fp=0,fn=0,correct=0;const errors=[];for(const [text,field,expected] of rows){const actual=check(text,lang)[field].status;correct+=+(actual===expected);if(actual!==expected)errors.push({text,field,expected,actual});tp+=+(actual==='specified'&&expected==='specified');fp+=+(actual==='specified'&&expected!=='specified');fn+=+(actual!=='specified'&&expected==='specified')}out[lang]={n:rows.length,correct,precision:tp/(tp+fp)||0,recall:tp/(tp+fn)||0,f1:2*tp/(2*tp+fp+fn)||0,errors}}console.log(version,JSON.stringify(out,null,2));}