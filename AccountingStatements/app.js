/* ==========================================================================
   Account Dictionary & Definitions Database
   ========================================================================== */
const accountDefinitions = {
  // Pioneer / Common Accounts
  "cash": {
    name: "Cash",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Coins, currency, checks, money orders, and balances in bank accounts. Cash is the most liquid asset and is listed first on the balance sheet.",
    formula: "Total Assets = Cash + Accounts Receivable + Supplies + Prepaid Insurance + Equipment (Net)"
  },
  "accounts-receivable": {
    name: "Accounts Receivable",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Amounts owed to the company by customers for goods sold or services performed on credit (open account). Typically collected within 30 to 60 days.",
    formula: "Assets = Owed by Customers"
  },
  "supplies": {
    name: "Supplies",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Materials used in business operations (e.g., stationery, printing supplies, cleaning products). Unlike inventory, they are not purchased for direct resale.",
    formula: "Supplies Expense = Supplies (Beginning) + Purchases - Supplies (Ending)"
  },
  "prepaid-insurance": {
    name: "Prepaid Insurance",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Advance payments for insurance coverage. Recorded as an asset and adjusted monthly to recognize the insurance expense as it expires over time.",
    formula: "Adjusting Entry: Debit Insurance Expense, Credit Prepaid Insurance"
  },
  "equipment": {
    name: "Equipment",
    classification: "Property, Plant, and Equipment (PP&E)",
    normalBalance: "Debit",
    definition: "Long-lived tangible assets used in operating activities (e.g., computers, office furniture, vehicles, machinery). Recorded at acquisition cost.",
    formula: "Book Value = Equipment Cost - Accumulated Depreciation"
  },
  "accumulated-depreciation-equipment": {
    name: "Accumulated Depreciation—Equipment",
    classification: "Contra Asset",
    normalBalance: "Credit",
    definition: "A contra-asset account representing the total depreciation expense charged against the equipment since purchase. Its balance is subtracted from the related asset on the balance sheet.",
    formula: "Book Value = $5,000 (Equipment) - $40 (Accum. Dep.) = <span class='formula-highlight'>$4,960</span>"
  },
  "total-assets": {
    name: "Total Assets",
    classification: "Summary Total",
    normalBalance: "Debit Balance",
    definition: "The total of all resources owned or controlled by the company that have future economic value. In Pioneer's unclassified sheet, this is $21,910.",
    formula: "Cash ($15,200) + A/R ($200) + Supplies ($1,000) + Prepaid Ins. ($550) + Net Equip. ($4,960) = <span class='formula-highlight'>$21,910</span>"
  },
  "notes-payable": {
    name: "Notes Payable",
    classification: "Current Liability / Long-Term Liability",
    normalBalance: "Credit",
    definition: "Written obligations to pay specific sums of money at a future date, usually with interest. Short-term notes are current; notes due after 1 year are long-term.",
    formula: "Interest = Principal &times; Rate &times; Time"
  },
  "accounts-payable": {
    name: "Accounts Payable",
    classification: "Current Liability",
    normalBalance: "Credit",
    definition: "Short-term obligations owed to suppliers for purchases of inventory, supplies, or services made on open credit terms. Usually settled within 30 days.",
    formula: "Liabilities = Owed to Creditors"
  },
  "interest-payable": {
    name: "Interest Payable",
    classification: "Current Liability",
    normalBalance: "Credit",
    definition: "Interest accrued on outstanding debt (like notes payable or mortgages) that has been incurred but not yet paid at the balance sheet date.",
    formula: "Interest Expense = Principal &times; Annual Rate &times; Time (Fraction of Year)"
  },
  "unearned-service-revenue": {
    name: "Unearned Service Revenue",
    classification: "Current Liability",
    normalBalance: "Credit",
    definition: "Cash received from a customer before the related services are performed. Represents a liability to perform the service in the future.",
    formula: "Adjusting Entry: Debit Unearned Revenue, Credit Service Revenue (as earned)"
  },
  "salaries-wages-payable": {
    name: "Salaries and Wages Payable",
    classification: "Current Liability",
    normalBalance: "Credit",
    definition: "Amounts earned by employees for work performed prior to the balance sheet date, but which have not yet been paid. Settled on the next payday.",
    formula: "Liabilities = Owed to Employees"
  },
  "total-liabilities": {
    name: "Total Liabilities",
    classification: "Summary Subtotal",
    normalBalance: "Credit Balance",
    definition: "The total of all claims of creditors on the company's assets. Represents the company's total debts or obligations.",
    formula: "Notes Pay. ($5,000) + A/P ($2,500) + Interest Pay. ($50) + Unearned Rev. ($800) + Salaries Pay. ($1,200) = <span class='formula-highlight'>$9,550</span>"
  },
  "owners-capital": {
    name: "Owner's Capital",
    classification: "Owner's Equity",
    normalBalance: "Credit",
    definition: "The owner's claim on the assets of the business, representing capital investments made by the owner plus cumulative net income minus owner drawings.",
    formula: "Ending Capital = Beginning Capital + Investments + Net Income - Drawings"
  },
  "owners-drawings": {
    name: "Owner's Drawings",
    classification: "Contra Owner's Equity",
    normalBalance: "Debit",
    definition: "Decreases in owner's equity resulting from withdrawals of cash or other assets by the owner for personal use. Represented as a deduction from capital.",
    formula: "Deduction from Owner's Capital"
  },
  "service-revenue": {
    name: "Service Revenue",
    classification: "Revenue",
    normalBalance: "Credit",
    definition: "Increases in owner's equity resulting from business activities performed to earn income, such as advertising services or consulting work.",
    formula: "Net Income = Revenues - Expenses"
  },
  "salaries-wages-expense": {
    name: "Salaries and Wages Expense",
    classification: "Expense",
    normalBalance: "Debit",
    definition: "The cost of salaries and wages earned by employees for services performed during the accounting period.",
    formula: "Decreases Net Income and Owner's Equity"
  },
  "rent-expense": {
    name: "Rent Expense",
    classification: "Expense",
    normalBalance: "Debit",
    definition: "The cost of leasing office space, equipment, or facilities during the accounting period.",
    formula: "Decreases Net Income and Owner's Equity"
  },
  "total-liabilities-equity": {
    name: "Total Liabilities and Owner's Equity",
    classification: "Summary Total",
    normalBalance: "Credit Balance",
    definition: "The sum of creditor claims (Liabilities) and owner claims (Equity). Under the accounting equation, this must perfectly equal Total Assets.",
    formula: "Total Liabilities ($9,550) + Owner's Capital ($12,360) = <span class='formula-highlight'>$21,910</span>"
  },

  // Softbyte Accounts
  "softbyte-revenue": {
    name: "Service Revenue (Softbyte)",
    classification: "Revenue",
    normalBalance: "Credit",
    definition: "Fees earned by Softbyte for computer services rendered ($4,700 total for the month).",
    formula: "Revenues = $4,700"
  },
  "softbyte-salaries-expense": {
    name: "Salaries & Wages Expense",
    classification: "Expense",
    normalBalance: "Debit",
    definition: "Cost of employee labor incurred by Softbyte during September ($900).",
    formula: "Expense deduction from income"
  },
  "softbyte-rent-expense": {
    name: "Rent Expense",
    classification: "Expense",
    normalBalance: "Debit",
    definition: "Cost of office space rent incurred by Softbyte ($600).",
    formula: "Rent Expense: $600"
  },
  "softbyte-advertising-expense": {
    name: "Advertising Expense",
    classification: "Expense",
    normalBalance: "Debit",
    definition: "Cost of promotion or advertisement incurred by Softbyte ($250).",
    formula: "Advertising Expense: $250"
  },
  "softbyte-utilities-expense": {
    name: "Utilities Expense",
    classification: "Expense",
    normalBalance: "Debit",
    definition: "Cost of electricity, water, and heating utilities consumed by Softbyte ($200).",
    formula: "Utilities Expense: $200"
  },
  "softbyte-net-income": {
    name: "Net Income",
    classification: "Summary Result",
    normalBalance: "Credit Increase to Equity",
    definition: "The excess of total revenues over total expenses. Increases the owner's capital account.",
    formula: "Service Revenue ($4,700) - Total Expenses ($1,950) = <span class='formula-highlight'>$2,750</span>"
  },
  "softbyte-net-loss": {
    name: "Net Loss",
    classification: "Summary Result",
    normalBalance: "Debit Decrease to Equity",
    definition: "The excess of total expenses over total revenues. In the second Owner's Equity statement example, Softbyte incurs a net loss of $10,000.",
    formula: "Net Loss: -$10,000"
  },
  "softbyte-capital-beg": {
    name: "Owner's Capital (Beginning)",
    classification: "Owner's Equity",
    normalBalance: "Credit",
    definition: "Owner's investment value at the beginning of the period. For a newly started business like Softbyte, this begins at $-0-.",
    formula: "Beginning Capital Sept 1: $0"
  },
  "softbyte-investments": {
    name: "Add: Investments",
    classification: "Owner's Capital Addition",
    normalBalance: "Credit",
    definition: "Cash or other assets invested into the business by the owner ($15,000). Increases equity.",
    formula: "Owner Capital Addition: $15,000"
  },
  "softbyte-drawings": {
    name: "Owner's Drawings",
    classification: "Contra Owner's Equity",
    normalBalance: "Debit",
    definition: "Withdrawals of cash by the owner for personal use ($1,300). Deducted from capital.",
    formula: "Deductions = Drawings ($1,300)"
  },
  "softbyte-capital-end": {
    name: "Owner's Capital (Ending - Net Income)",
    classification: "Owner's Equity",
    normalBalance: "Credit",
    definition: "The ending capital balance of Softbyte on September 30, incorporating Net Income and drawings.",
    formula: "Beg. Capital ($0) + Invest. ($15,000) + Net Income ($2,750) - Drawings ($1,300) = <span class='formula-highlight'>$16,450</span>"
  },
  "softbyte-capital-end-loss": {
    name: "Owner's Capital (Ending - Net Loss)",
    classification: "Owner's Equity",
    normalBalance: "Credit",
    definition: "The ending capital balance of Softbyte on September 30, incorporating a Net Loss of $10,000.",
    formula: "Beg. Capital ($0) + Invest. ($15,000) - Net Loss ($10,000) - Drawings ($1,300) = <span class='formula-highlight'>$3,700</span>"
  },
  "softbyte-total-assets": {
    name: "Total Assets (Softbyte)",
    classification: "Summary Total",
    normalBalance: "Debit Balance",
    definition: "Total resources owned by Softbyte on September 30, 2022.",
    formula: "Cash ($8,050) + Accounts Rec. ($1,400) + Supplies ($1,600) + Equipment ($7,000) = <span class='formula-highlight'>$18,050</span>"
  },
  "softbyte-total-liabilities-equity": {
    name: "Total Liabilities and Owner's Equity",
    classification: "Summary Total",
    normalBalance: "Credit Balance",
    definition: "The combined claims of creditors and owners on Softbyte's assets. Matches total assets.",
    formula: "Accounts Payable ($1,600) + Ending Capital ($16,450) = <span class='formula-highlight'>$18,050</span>"
  },
  "softbyte-cash-receipts": {
    name: "Cash receipts from revenues",
    classification: "Operating Cash Flow",
    normalBalance: "Debit Cash Increase",
    definition: "Cash collected from customers for services rendered. Note: This differs from Service Revenue ($4,700) because some sales were made on credit (A/R) and not yet collected.",
    formula: "Operating activities cash inflow"
  },
  "softbyte-cash-payments": {
    name: "Cash payments for expenses",
    classification: "Operating Cash Flow",
    normalBalance: "Credit Cash Decrease",
    definition: "Actual cash disbursements made to pay operating expenses ($1,950).",
    formula: "Operating activities cash outflow"
  },
  "softbyte-operating-cash": {
    name: "Net cash provided by operating activities",
    classification: "Cash Flow Subtotal",
    normalBalance: "Debit Balance",
    definition: "The net cash surplus generated by day-to-day operating transactions ($1,350).",
    formula: "Receipts ($3,300) - Payments ($1,950) = <span class='formula-highlight'>$1,350</span>"
  },
  "softbyte-purchase-equipment": {
    name: "Purchase of equipment",
    classification: "Investing Cash Flow",
    normalBalance: "Credit Cash Decrease",
    definition: "Cash outflow from buying long-term productive assets (Equipment purchase: $7,000).",
    formula: "Investing activities cash outflow"
  },
  "softbyte-financing-cash": {
    name: "Net cash provided by financing activities",
    classification: "Cash Flow Subtotal",
    normalBalance: "Debit Balance",
    definition: "Net cash inflow from owner transactions (investments minus drawings: $13,700).",
    formula: "Investments ($15,000) - Drawings ($1,300) = <span class='formula-highlight'>$13,700</span>"
  },
  "softbyte-net-increase-cash": {
    name: "Net increase in cash",
    classification: "Summary Cash Change",
    normalBalance: "Debit Balance",
    definition: "The net change in the cash balance during September.",
    formula: "Operating ($1,350) + Investing (-$7,000) + Financing ($13,700) = <span class='formula-highlight'>$8,050</span>"
  },
  "softbyte-cash-beg": {
    name: "Cash at the beginning of the period",
    classification: "Beginning Cash Balance",
    normalBalance: "Debit",
    definition: "Cash balance on September 1 ($0 for a new business).",
    formula: "Beginning Cash: $0"
  },
  "softbyte-cash-end": {
    name: "Cash at the end of the period",
    classification: "Ending Cash Balance",
    normalBalance: "Debit",
    definition: "The actual cash balance on hand at September 30. Matches the Cash balance on the Balance Sheet.",
    formula: "Net Increase ($8,050) + Beginning Cash ($0) = <span class='formula-highlight'>$8,050</span>"
  },

  // Pioneer Adjusted Accounts
  "supplies-expense": {
    name: "Supplies Expense",
    classification: "Expense",
    normalBalance: "Debit",
    definition: "The cost of supplies consumed or used up during the period. Calculated by taking beginning supplies plus supplies bought and subtracting supplies remaining on hand.",
    formula: "Adjusting Entry: Debit Supplies Expense, Credit Supplies"
  },
  "insurance-expense": {
    name: "Insurance Expense",
    classification: "Expense",
    normalBalance: "Debit",
    definition: "The portion of prepaid insurance premiums that has expired during the accounting period due to the passage of time.",
    formula: "Adjusting Entry: Debit Insurance Expense, Credit Prepaid Insurance"
  },
  "interest-expense": {
    name: "Interest Expense",
    classification: "Expense",
    normalBalance: "Debit",
    definition: "The cost of borrowing money. Interest incurred on bank notes or mortgages that has accrued during October.",
    formula: "Adjusting Entry: Debit Interest Expense, Credit Interest Payable"
  },
  "depreciation-expense": {
    name: "Depreciation Expense",
    classification: "Expense",
    normalBalance: "Debit",
    definition: "The periodic allocation of the cost of a long-lived physical asset (like equipment) to expense over its useful life, representing consumption of its service potential.",
    formula: "Adjusting Entry: Debit Depreciation Expense, Credit Accumulated Depreciation"
  },
  "pioneer-revenue-adjusted": {
    name: "Service Revenue (Adjusted)",
    classification: "Revenue",
    normalBalance: "Credit",
    definition: "Pioneer's total revenue for October after accounting adjustments, including accrued revenues not yet billed ($10,600 total).",
    formula: "Service Revenue = Unadjusted ($10,000) + Accrued ($600)"
  },
  "pioneer-net-income": {
    name: "Net Income (Pioneer)",
    classification: "Summary Result",
    normalBalance: "Credit Increase to Equity",
    definition: "Pioneer Advertising's net income for October 2022. It flows directly to the Owner's Equity Statement.",
    formula: "Revenues ($10,600) - Total Expenses ($7,740) = <span class='formula-highlight'>$2,860</span>"
  },
  "pioneer-capital-beg": {
    name: "Owner's Capital (Beginning)",
    classification: "Owner's Equity",
    normalBalance: "Credit",
    definition: "The owner's equity stake at the start of October. For Pioneer Advertising, this was $-0-.",
    formula: "Beginning Capital Oct 1: $0"
  },
  "pioneer-investments": {
    name: "Add: Investments (Pioneer)",
    classification: "Owner's Capital Addition",
    normalBalance: "Credit",
    definition: "Capital invested into Pioneer by the owner at startup ($10,000).",
    formula: "Owner Capital Addition: $10,000"
  },

  // SnowGo Company Trial Balance Accounts
  "snowgo-cash": {
    name: "Cash",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Cash balance on hand at SnowGo Company on December 31, 2022 ($7,000).",
    formula: "Debit ledger balance"
  },
  "snowgo-ar": {
    name: "Accounts Receivable",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Amounts owed to SnowGo Company by customers for winter services performed on credit ($4,000).",
    formula: "Trade receivables ledger balance"
  },
  "snowgo-prepaid": {
    name: "Prepaid Insurance",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Unexpired insurance premiums paid in advance by SnowGo ($6,000).",
    formula: "Short-term deferral asset"
  },
  "snowgo-equipment": {
    name: "Equipment",
    classification: "Property, Plant, and Equipment (PP&E)",
    normalBalance: "Debit",
    definition: "Cost of SnowGo's snowplows, tools, and office machinery ($88,000).",
    formula: "Operating long-term assets"
  },
  "snowgo-notes-payable": {
    name: "Notes Payable",
    classification: "Liability",
    normalBalance: "Credit",
    definition: "Written financial promises owed to creditors by SnowGo ($19,000).",
    formula: "Credit ledger balance"
  },
  "snowgo-accounts-payable": {
    name: "Accounts Payable",
    classification: "Current Liability",
    normalBalance: "Credit",
    definition: "Amounts SnowGo owes to suppliers for gas, parts, and accessories bought on credit ($22,000).",
    formula: "Trade liabilities ledger balance"
  },
  "snowgo-salaries-payable": {
    name: "Salaries and Wages Payable",
    classification: "Current Liability",
    normalBalance: "Credit",
    definition: "Unpaid salaries owed to SnowGo plow drivers at year-end ($2,000).",
    formula: "Accrued labor liability"
  },
  "snowgo-capital": {
    name: "Owner's Capital",
    classification: "Owner's Equity",
    normalBalance: "Credit",
    definition: "Owner's equity capital balance in SnowGo Company ($20,000).",
    formula: "Owner capital ledger balance"
  },
  "snowgo-drawings": {
    name: "Owner's Drawings",
    classification: "Contra Owner's Equity",
    normalBalance: "Debit",
    definition: "Personal withdrawals of cash by the owner of SnowGo ($8,000).",
    formula: "Decreases capital balance"
  },
  "snowgo-revenue": {
    name: "Service Revenue",
    classification: "Revenue",
    normalBalance: "Credit",
    definition: "Revenues earned by SnowGo for performing winter plowing and salting services ($95,000).",
    formula: "Credit ledger balance"
  },
  "snowgo-utilities-expense": {
    name: "Utilities Expense",
    classification: "Expense",
    normalBalance: "Debit",
    definition: "Utilities cost (heat, telephone, electricity) incurred by SnowGo ($3,000).",
    formula: "Debit ledger balance"
  },
  "snowgo-salaries-expense": {
    name: "Salaries and Wages Expense",
    classification: "Expense",
    normalBalance: "Debit",
    definition: "Labor costs paid to plow drivers and office staff at SnowGo ($42,000).",
    formula: "Debit ledger balance"
  },

  // Franklin Company specific classified accounts
  "franklin-cash": {
    name: "Cash",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Cash in bank accounts, checking accounts, and petty cash. Part of Current Assets on Franklin's classified sheet.",
    formula: "Franklin Cash: $6,600"
  },
  "franklin-debt-investments": {
    name: "Debt Investments",
    classification: "Current Asset / Long-Term Investment",
    normalBalance: "Debit",
    definition: "Investments in government bonds or corporate debt. Classified as current if the company intends to sell them within 1 year or operating cycle.",
    formula: "Classified: Current Asset (held for short term)"
  },
  "franklin-accounts-receivable": {
    name: "Accounts Receivable",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Owed by trade customers. Classified under Current Assets as it converts to cash in the short term.",
    formula: "Franklin A/R: $7,000"
  },
  "franklin-notes-receivable": {
    name: "Notes Receivable",
    classification: "Current Asset / Long-Term Asset",
    normalBalance: "Debit",
    definition: "Formal written promises of payment from customers. Classified as current since it matures in less than 1 year.",
    formula: "Short-Term Asset maturity"
  },
  "franklin-inventory": {
    name: "Inventory",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Goods purchased and held for resale to customers. Converted to cash through sales in the normal operating cycle.",
    formula: "Current Asset = Ready for sale"
  },
  "franklin-supplies": {
    name: "Supplies",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "In-store and office supplies ($2,100). Higher volume than Pioneer Advertising, but still classified under Current Assets.",
    formula: "Unused supplies asset"
  },
  "franklin-prepaid-insurance": {
    name: "Prepaid Insurance",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Prepaid premium ($400) expected to expire in the short term.",
    formula: "Short-term deferral"
  },
  "franklin-total-current-assets": {
    name: "Total Current Assets",
    classification: "Summary Subtotal",
    normalBalance: "Debit Balance",
    definition: "Assets that a company expects to convert to cash or use up within one year or its operating cycle, whichever is longer.",
    formula: "Cash ($6.6k) + Debt Inv. ($2k) + A/R ($7k) + Notes Rec. ($1k) + Inventory ($3k) + Supplies ($2.1k) + Prepaid Ins. ($400) = <span class='formula-highlight'>$22,100</span>"
  },
  "franklin-stock-investments": {
    name: "Stock Investments",
    classification: "Long-Term Investment",
    normalBalance: "Debit",
    definition: "Investments in stocks of other companies that are held for long-term strategic reasons or dividend yield rather than rapid trading.",
    formula: "Long-Term Investments Subtotal = Stocks ($5,200) + Real Estate ($2,000) = <span class='formula-highlight'>$7,200</span>"
  },
  "franklin-real-estate-investments": {
    name: "Investment in Real Estate",
    classification: "Long-Term Investment",
    normalBalance: "Debit",
    definition: "Land or buildings held for capital appreciation or rental income rather than active business use. Listed under Long-Term Investments.",
    formula: "Investment Asset"
  },
  "franklin-land": {
    name: "Land",
    classification: "Property, Plant, and Equipment (PP&E)",
    normalBalance: "Debit",
    definition: "Land owned and used in operations (e.g. factory or office site). Note: Land is the only tangible operating asset that is **not depreciated**.",
    formula: "PPE = Tangible Operating Assets"
  },
  "franklin-equipment": {
    name: "Equipment",
    classification: "Property, Plant, and Equipment (PP&E)",
    normalBalance: "Debit",
    definition: "Machinery, computers, or office tools used in operations. Franklin owns $24,000 worth of equipment.",
    formula: "Net Book Value = Equipment ($24,000) - Accum. Depreciation ($5,000) = <span class='formula-highlight'>$19,000</span>"
  },
  "franklin-accumulated-depreciation": {
    name: "Accumulated Depreciation—Equipment",
    classification: "Contra Asset",
    normalBalance: "Credit",
    definition: "Cumulative depreciation recorded for Franklin's equipment. Reduces gross Equipment cost to show the net book value on the balance sheet.",
    formula: "Net PPE = Land ($10k) + Net Equipment ($19k) = <span class='formula-highlight'>$29,000</span>"
  },
  "franklin-patents": {
    name: "Patents",
    classification: "Intangible Asset",
    normalBalance: "Debit",
    definition: "Exclusive rights granted by the government to manufacture, use, or sell an invention. Has no physical substance but represents major value. Amortized over useful life.",
    formula: "Total Assets = Current ($22.1k) + Long-term ($7.2k) + PPE ($29k) + Patents ($3.1k) = <span class='formula-highlight'>$61,400</span>"
  },
  "franklin-total-assets": {
    name: "Total Assets",
    classification: "Summary Total",
    normalBalance: "Debit Balance",
    definition: "The grand total of resources owned by Franklin. Sum of Current, Long-term, PPE, and Intangible asset groups.",
    formula: "Current ($22,100) + Investments ($7,200) + PP&E ($29,000) + Intangibles ($3,100) = <span class='formula-highlight'>$61,400</span>"
  },
  "franklin-notes-payable-current": {
    name: "Notes Payable (Current)",
    classification: "Current Liability",
    normalBalance: "Credit",
    definition: "Notes due to be paid within one year (usually bank lines or supplier trade notes maturing shortly). Listed under Current Liabilities.",
    formula: "Franklin Current Liabilities Total = <span class='formula-highlight'>$16,050</span>"
  },
  "franklin-total-current-liabilities": {
    name: "Total Current Liabilities",
    classification: "Summary Subtotal",
    normalBalance: "Credit Balance",
    definition: "Obligations that a company expects to pay within the next year or its operating cycle, whichever is longer, using existing current assets.",
    formula: "Notes Pay ($11k) + A/P ($2.1k) + Unearned Rev ($900) + Salaries Pay ($1.6k) + Interest Pay ($450) = <span class='formula-highlight'>$16,050</span>"
  },
  "franklin-mortgage-payable": {
    name: "Mortgage Payable",
    classification: "Long-Term Liability",
    normalBalance: "Credit",
    definition: "Long-term debt secured by real estate assets. Paid off over multiple years; only the portion due next year would slide into current liabilities.",
    formula: "Long-Term Liability = Debt due after 1 year"
  },
  "franklin-notes-payable-long-term": {
    name: "Notes Payable (Long-Term)",
    classification: "Long-Term Liability",
    normalBalance: "Credit",
    definition: "Long-term promissory notes due after 1 year ($1,300). Franklin separates current notes ($11,000) and long-term notes ($1,300).",
    formula: "Total Long-Term = Mortgage ($10,000) + Notes ($1,300) = <span class='formula-highlight'>$11,300</span>"
  },
  "franklin-total-long-term-liabilities": {
    name: "Total Long-Term Liabilities",
    classification: "Summary Subtotal",
    normalBalance: "Credit Balance",
    definition: "Obligations that a company expects to pay after one year, such as long-term bank loans, bonds, or mortgages.",
    formula: "Mortgage ($10,000) + Notes Payable ($1,300) = <span class='formula-highlight'>$11,300</span>"
  },
  "franklin-total-liabilities": {
    name: "Total Liabilities",
    classification: "Summary Subtotal",
    normalBalance: "Credit Balance",
    definition: "Sum of current and long-term debts. Represents the total legal financial claims of creditors on Franklin's assets.",
    formula: "Current Liabilities ($16,050) + Long-Term Liabilities ($11,300) = <span class='formula-highlight'>$27,350</span>"
  },
  "franklin-owners-capital": {
    name: "Owner's Capital",
    classification: "Owner's Equity",
    normalBalance: "Credit",
    definition: "Franklin Company owner's equity stake. It balances the remaining assets after all liabilities have been satisfied.",
    formula: "Equity = Assets ($61,400) - Liabilities ($27,350) = <span class='formula-highlight'>$34,050</span>"
  },
  "franklin-total-liabilities-equity": {
    name: "Total Liabilities and Owner's Equity",
    classification: "Summary Total",
    normalBalance: "Credit Balance",
    definition: "Total claims on Franklin's assets. Balanced exactly with Total Assets.",
    formula: "Total Liabilities ($27,350) + Owner's Capital ($34,050) = <span class='formula-highlight'>$61,400</span>"
  },

  // Southwest partial accounts
  "sw-cash": {
    name: "Cash and cash equivalents",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Southwest Airlines' cash plus highly liquid short-term investments (like US Treasury bills) maturing within 90 days. Valued in millions ($2,548M = $2.548 Billion).",
    formula: "Real-world cash liquid pool"
  },
  "sw-investments": {
    name: "Short-term investments",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Investments in marketable securities (e.g. commercial paper, certificates of deposit) maturing within 12 months. Earning interest while remaining highly liquid.",
    formula: "Southwest Cash & Investments = $2,548M + $1,524M = $4,072M"
  },
  "sw-receivables": {
    name: "Accounts and other receivables",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Amounts owed by corporate travel accounts, credit card processors, and freight accounts. Net of allowance for doubtful accounts.",
    formula: "Trade and miscellaneous receivables"
  },
  "sw-inventories": {
    name: "Inventories of parts and supplies, at cost",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Physical stock of aircraft parts, fuel, and flight consumables. Stated at cost (usually using FIFO or Average Cost methods). Crucial inventory for airlines.",
    formula: "Airline inventory pool"
  },
  "sw-prepaid": {
    name: "Prepaid expenses and other current assets",
    classification: "Current Asset",
    normalBalance: "Debit",
    definition: "Advance payments for airport gate leases, aircraft rentals, insurance, and vendor deposits ($287M). Expected to expire or be consumed within 1 year.",
    formula: "Prepayments and miscellaneous current assets"
  },
  "sw-total-current": {
    name: "Total current assets",
    classification: "Summary Subtotal",
    normalBalance: "Debit Balance",
    definition: "Total of all resources Southwest expects to convert to cash, sell, or consume within one year ($5,974M or ~$5.97 Billion).",
    formula: "Cash ($2,548) + Short-term Inv. ($1,524) + Receivables ($1,086) + Inventories ($529) + Prepaids ($287) = <span class='formula-highlight'>$5,974M</span>"
  },

  // Alphabet (Long-Term Investments)
  "alphabet-non-marketable": {
    name: "Non-marketable investments",
    classification: "Long-Term Investment",
    normalBalance: "Debit",
    definition: "Investments in stocks, debt, or funds of private entities that are not traded on public stock exchanges. Since they cannot be easily liquidated, they are classified under long-term investments rather than current assets.",
    formula: "Alphabet Long-Term Investments = <span class='formula-highlight'>$13,078M</span>"
  },

  // Tesla (Property, Plant, and Equipment)
  "tesla-machinery": {
    name: "Machinery, equipment, vehicles and office furniture",
    classification: "Property, Plant, and Equipment (PP&E)",
    normalBalance: "Debit",
    definition: "Tangible physical assets owned by Tesla and used directly in operations to manufacture and distribute electric vehicles, plus office tools, machinery, and factory vehicles.",
    formula: "Gross PP&E = Machinery + Tooling + Leasehold + Land & Buildings + Computers + CIP"
  },
  "tesla-tooling": {
    name: "Tooling",
    classification: "Property, Plant, and Equipment (PP&E)",
    normalBalance: "Debit",
    definition: "Specialized manufacturing molds, dies, and assembly line tools designed to produce specific vehicle models or battery packs. Represents a major asset class for automotive manufacturers.",
    formula: "Subject to depreciation based on estimated units of production."
  },
  "tesla-leasehold": {
    name: "Leasehold improvements",
    classification: "Property, Plant, and Equipment (PP&E)",
    normalBalance: "Debit",
    definition: "Capitalized costs incurred to modify or improve leased retail spaces, factories, or offices (such as building partition walls, installing lights, or upgrading wiring) that revert to the lessor when the lease ends. Amortized over the shorter of the lease term or useful life.",
    formula: "Amortized over lease period."
  },
  "tesla-land-buildings": {
    name: "Land and buildings",
    classification: "Property, Plant, and Equipment (PP&E)",
    normalBalance: "Debit",
    definition: "The cost of land owned by Tesla and factory buildings (such as Gigafactories) erected upon it. Land is not depreciated, but buildings are depreciated over their useful life (typically 30-40 years).",
    formula: "Only Buildings are depreciated; Land remains at cost."
  },
  "tesla-computers": {
    name: "Computer equipment, hardware and software",
    classification: "Property, Plant, and Equipment (PP&E)",
    normalBalance: "Debit",
    definition: "Supercomputers, server hardware, and software packages used in Tesla's operations, autonomous driving AI training networks, and offices.",
    formula: "Computer asset group"
  },
  "tesla-cip": {
    name: "Construction in progress",
    classification: "Property, Plant, and Equipment (PP&E)",
    normalBalance: "Debit",
    definition: "Costs accumulated for building factory lines, Gigafactory extensions, or machinery that is not yet fully completed and operational. Note: Assets in CIP are **not depreciated** until they are placed in service.",
    formula: "Transferred to active PP&E asset groups when finished."
  },
  "tesla-accum-dep": {
    name: "Accumulated depreciation (Tesla)",
    classification: "Contra Asset",
    normalBalance: "Credit",
    definition: "The cumulative sum of all depreciation expenses recorded against Tesla's active PP&E assets. It is subtracted from gross PP&E to determine the net book value.",
    formula: "Net PP&E ($11,330,077k) = Gross PP&E ($14,029,175k) - Accum. Depreciation ($2,699,098k)"
  },
  "tesla-total": {
    name: "Total Property, plant, and equipment, net",
    classification: "Summary Subtotal",
    normalBalance: "Debit Balance",
    definition: "The net carrying value of Tesla's tangible operating infrastructure after subtracting accumulated depreciation.",
    formula: "Gross PP&E ($14,029,175) - Depr. ($2,699,098) = <span class='formula-highlight'>$11,330,077k</span>"
  },

  // Disney (Intangibles and Goodwill)
  "disney-character": {
    name: "Character/franchise intangibles, copyrights and trademarks",
    classification: "Intangible Asset",
    normalBalance: "Debit",
    definition: "The intellectual property rights, trademarks, and copyrights associated with Disney's characters (e.g., Mickey Mouse, Marvel superheroes, Star Wars characters) and media franchises. Some are amortized over their legal/useful life.",
    formula: "Gross Intangible Assets = Character + MVPD + Other = $24,768M"
  },
  "disney-mvpd": {
    name: "MVPD agreements",
    classification: "Intangible Asset",
    normalBalance: "Debit",
    definition: "Multichannel Video Programming Distributor agreements representing legal carriage deals Disney has with cable, satellite, and telecommunications providers to distribute Disney's networks (e.g., ESPN, Disney Channel).",
    formula: "Amortized over carriage agreement life."
  },
  "disney-other": {
    name: "Other amortizable intangible assets",
    classification: "Intangible Asset",
    normalBalance: "Debit",
    definition: "Patents, customer lists, and contracts that have finite lives and are systematically amortized over time.",
    formula: "Gross Amortizable Intangibles: $24,768M"
  },
  "disney-amortization": {
    name: "Accumulated amortization (Disney)",
    classification: "Contra Asset",
    normalBalance: "Credit",
    definition: "The total accumulated write-offs of Disney's finite-lived intangible assets. Similar to accumulated depreciation, it is subtracted from gross intangible assets.",
    formula: "Net Amortizable Intangibles = Gross ($24,768) - Accum. Amortization ($3,393) = <span class='formula-highlight'>$21,375M</span>"
  },
  "disney-indefinite": {
    name: "Indefinite lived intangible assets",
    classification: "Intangible Asset",
    normalBalance: "Debit",
    definition: "Intangible assets that have no foreseeable limit to the period over which they are expected to generate cash flows (e.g., trade names). These are **not amortized** but must be tested for impairment annually.",
    formula: "Net Intangibles = Amortizable ($21,375) + Indefinite ($1,840) = <span class='formula-highlight'>$23,215M</span>"
  },
  "disney-goodwill": {
    name: "Goodwill",
    classification: "Intangible Asset",
    normalBalance: "Debit",
    definition: "The excess of the purchase price over the fair market value of net identifiable assets acquired in a business merger (e.g., Disney's acquisition of Pixar, Marvel, or 21st Century Fox). Goodwill has an indefinite life and is tested for impairment annually.",
    formula: "Total Disney Intangibles & Goodwill = Intangibles net ($23,215) + Goodwill ($88,293) = <span class='formula-highlight'>$111,508M</span>"
  },
  "disney-total": {
    name: "Total Intangibles and Goodwill",
    classification: "Summary Subtotal",
    normalBalance: "Debit Balance",
    definition: "The combined carrying value of Disney's intellectual property, trademark agreements, and corporate goodwill.",
    formula: "Net Intangibles ($23,215) + Goodwill ($88,293) = <span class='formula-highlight'>$111,508M</span>"
  },

  // Nike (Current Liabilities)
  "nike-current-portion": {
    name: "Current portion of long-term debt",
    classification: "Current Liability",
    normalBalance: "Credit",
    definition: "The principal amount of long-term bonds, mortgages, or notes that is scheduled to mature and be paid within the next 12 months.",
    formula: "Nike Current Portion = $6M"
  },
  "nike-notes-payable": {
    name: "Notes payable (Nike)",
    classification: "Current Liability",
    normalBalance: "Credit",
    definition: "Short-term promissory notes due to banks or other creditors within one year. Nike's balance is $9M.",
    formula: "Short-term debt obligations"
  },
  "nike-accounts-payable": {
    name: "Accounts payable (Nike)",
    classification: "Current Liability",
    normalBalance: "Credit",
    definition: "Amounts Nike owes to vendors for raw materials, footwear/apparel manufacturing, and administrative services ($2,612M).",
    formula: "Trade payables"
  },
  "nike-accrued": {
    name: "Accrued liabilities",
    classification: "Current Liability",
    normalBalance: "Credit",
    definition: "Liabilities for expenses that have been incurred but not yet billed or paid at the balance sheet date, such as accrued employee bonuses, advertising agreements, or utilities.",
    formula: "Accruals = Unbilled Expenses"
  },
  "nike-taxes": {
    name: "Income taxes payable",
    classification: "Current Liability",
    normalBalance: "Credit",
    definition: "Income tax liabilities owed to federal, state, and international governments based on taxable income earned during the period.",
    formula: "Accrued Corporate Tax obligations"
  },
  "nike-total": {
    name: "Total current liabilities (Nike)",
    classification: "Summary Subtotal",
    normalBalance: "Credit Balance",
    definition: "The total of Nike's short-term debts due within one year, indicating immediate cash flow demands.",
    formula: "Current Portion ($6) + Notes ($9) + A/P ($2,612) + Accrued ($5,010) + Taxes ($229) = <span class='formula-highlight'>$7,866M</span>"
  },

  // Netflix (Liabilities)
  "netflix-longterm-debt": {
    name: "Long-term debt",
    classification: "Long-Term Liability",
    normalBalance: "Credit",
    definition: "Bonds or term loans Netflix has issued to finance content production and streaming infrastructure, which mature after one year ($10,360,058k).",
    formula: "Non-current interest-bearing debt"
  },
  "netflix-other-liab": {
    name: "Other non-current liabilities",
    classification: "Long-Term Liability",
    normalBalance: "Credit",
    definition: "Long-term obligations that do not represent trade debt, such as long-term content licensing payables or deferred tax liabilities.",
    formula: "Other non-current obligations"
  },
  "netflix-liab-total": {
    name: "Total non-current liabilities",
    classification: "Summary Subtotal",
    normalBalance: "Credit Balance",
    definition: "Netflix's total liabilities due after one year.",
    formula: "Long-term Debt ($10,360,058) + Other ($129,231) = <span class='formula-highlight'>$10,489,289k</span>"
  },

  // Netflix (Equity)
  "netflix-common-stock": {
    name: "Common stock",
    classification: "Stockholders' Equity",
    normalBalance: "Credit",
    definition: "The value of capital contributed by Netflix's shareholders in exchange for common stock shares (436,598,597 shares outstanding).",
    formula: "Common Stock = Share capital"
  },
  "netflix-retained-earnings": {
    name: "Retained earnings",
    classification: "Stockholders' Equity",
    normalBalance: "Credit",
    definition: "Cumulative net income earned by Netflix since its inception, minus any dividends paid out to shareholders. Represents reinvested profits.",
    formula: "Retained Earnings (Ending) = Retained Earnings (Beginning) + Net Income - Dividends"
  },
  "netflix-equity-total": {
    name: "Total stockholders' equity",
    classification: "Summary Total",
    normalBalance: "Credit Balance",
    definition: "The owners' residual interest in Netflix's assets after deducting all liabilities.",
    formula: "Common Stock ($2,793,929) + Retained Earnings ($4,788,228) = <span class='formula-highlight'>$7,582,157k</span>"
  },
  
  // General definitions
  "expenses": {
    name: "Expenses",
    classification: "Expense",
    normalBalance: "Debit",
    definition: "Assets used up or liabilities incurred in the process of generating revenue. They decrease owner's equity.",
    formula: "Revenues - Expenses = Net Income"
  }
};

/* ==========================================================================
   Trial Balance Simulator Core Data (Post-Closing Trial Balance)
   ========================================================================== */
const defaultTrialBalance = [
  { id: "tb-cash", name: "Cash", debit: 15200, credit: 0, isDebitEditable: true, isCreditEditable: false },
  { id: "tb-ar", name: "Accounts Receivable", debit: 200, credit: 0, isDebitEditable: true, isCreditEditable: false },
  { id: "tb-supplies", name: "Supplies", debit: 1000, credit: 0, isDebitEditable: true, isCreditEditable: false },
  { id: "tb-prepaid", name: "Prepaid Insurance", debit: 550, credit: 0, isDebitEditable: true, isCreditEditable: false },
  { id: "tb-equip", name: "Equipment", debit: 5000, credit: 0, isDebitEditable: true, isCreditEditable: false },
  { id: "tb-accum-dep", name: "Accumulated Depreciation—Equipment", debit: 0, credit: 40, isDebitEditable: false, isCreditEditable: true },
  { id: "tb-notes-pay", name: "Notes Payable", debit: 0, credit: 5000, isDebitEditable: false, isCreditEditable: true },
  { id: "tb-acct-pay", name: "Accounts Payable", debit: 0, credit: 2500, isDebitEditable: false, isCreditEditable: true },
  { id: "tb-unearned", name: "Unearned Service Revenue", debit: 0, credit: 800, isDebitEditable: false, isCreditEditable: true },
  { id: "tb-salaries", name: "Salaries and Wages Payable", debit: 0, credit: 1200, isDebitEditable: false, isCreditEditable: true },
  { id: "tb-interest", name: "Interest Payable", debit: 0, credit: 50, isDebitEditable: false, isCreditEditable: true },
  { id: "tb-capital", name: "Owner's Capital", debit: 0, credit: 12360, isDebitEditable: false, isCreditEditable: true }
];

let trialBalanceState = JSON.parse(JSON.stringify(defaultTrialBalance));

/* ==========================================================================
   Application Initialization
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  // Initialize Lucide Icons
  lucide.createIcons();
  
  // Theme Manager Setup
  initTheme();

  // Sidebar Collapse Toggle (desktop/tablet)
  initSidebarCollapse();

  // Mobile sidebar (offcanvas)
  initMobileSidebar();
  
  // Navigation Menu Event Listeners
  initNavigation();
  
  // Account Inspector Listener
  initAccountInspector();

  // Trial Balance Setup
  initTrialBalanceSimulator();

  // Map Comparison Hover Animations
  initComparisonMapper();

  // Flow Map Hover Animations (Adjusted Trial Balance)
  initAdjustedTBFlowMapper();

  // Search Implementation
  initSearch();

  // Print Event
  document.getElementById("print-btn").addEventListener("click", () => {
    window.print();
  });

  // Tablet: start with collapsed sidebar (icon-only) by default
  if (window.innerWidth > 768 && window.innerWidth <= 1024) {
    document.querySelector(".app-container").classList.add("sidebar-collapsed");
  }
});

/* ==========================================================================
   Sidebar Collapse Toggle logic (Desktop / Tablet icon-rail)
   ========================================================================== */
function initSidebarCollapse() {
  const toggleBtnSidebar = document.getElementById("sidebar-toggle-sidebar");
  const appContainer = document.querySelector(".app-container");
  
  if (toggleBtnSidebar && appContainer) {
    toggleBtnSidebar.addEventListener("click", () => {
      // On mobile this button is hidden, so this only runs on tablet/desktop
      if (window.innerWidth > 768) {
        appContainer.classList.toggle("sidebar-collapsed");
      }
    });
  }
}

/* ==========================================================================
   Mobile Offcanvas Sidebar
   ========================================================================== */
function initMobileSidebar() {
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const overlay = document.getElementById("sidebar-overlay");
  const appContainer = document.querySelector(".app-container");

  function openMobileSidebar() {
    appContainer.classList.add("mobile-sidebar-open");
    overlay.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent body scroll
  }

  function closeMobileSidebar() {
    appContainer.classList.remove("mobile-sidebar-open");
    overlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
      if (appContainer.classList.contains("mobile-sidebar-open")) {
        closeMobileSidebar();
      } else {
        openMobileSidebar();
      }
    });
  }

  if (overlay) {
    overlay.addEventListener("click", closeMobileSidebar);
  }

  // Store reference for use in other functions
  window._closeMobileSidebar = closeMobileSidebar;

  // Close mobile sidebar on window resize back to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMobileSidebar();
    }
  });
}

/* ==========================================================================
   Theme Management
   ========================================================================== */
function initTheme() {
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("theme") || "dark";
  
  document.documentElement.setAttribute("data-theme", savedTheme);
  
  themeToggle.addEventListener("click", () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  });
}

/* ==========================================================================
   Navigation Tabs Controller
   ========================================================================== */
function initNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      const tabId = item.getAttribute("data-tab");
      switchTab(tabId);
    });
  });
}

function switchTab(tabId) {
  // Close mobile sidebar when navigating
  if (window._closeMobileSidebar) window._closeMobileSidebar();

  // Update sidebar active link
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach(item => {
    if (item.getAttribute("data-tab") === tabId) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  // Toggle visible panels
  const panels = document.querySelectorAll(".tab-panel");
  panels.forEach(panel => {
    if (panel.id === `tab-${tabId}`) {
      panel.classList.add("active");
    } else {
      panel.classList.remove("active");
    }
  });

  // Update top bar title
  const currentTitle = document.getElementById("current-title");
  const dateBadge = document.getElementById("date-badge");
  
  // Update Header text based on tab to match user's explicit naming requests
  switch (tabId) {
    case "dashboard":
      currentTitle.innerText = "Document Directory";
      dateBadge.innerText = "Statement Index";
      break;
    case "tabular-summary":
      currentTitle.innerText = "Tabular Summary";
      dateBadge.innerText = "Softbyte Transactions";
      break;
    case "income-statement":
      currentTitle.innerText = "Income Statement";
      dateBadge.innerText = "Softbyte";
      break;
    case "pioneer-income":
      currentTitle.innerText = "Income Statement";
      dateBadge.innerText = "Pioneer Advertising";
      break;
    case "equity-statement-income":
      currentTitle.innerText = "Owner's Equity Statement";
      dateBadge.innerText = "Softbyte [Net Income]";
      break;
    case "equity-statement-loss":
      currentTitle.innerText = "Owner's Equity Statement";
      dateBadge.innerText = "Softbyte [Net Loss]";
      break;
    case "pioneer-equity":
      currentTitle.innerText = "Owner's Equity Statement";
      dateBadge.innerText = "Pioneer Advertising";
      break;
    case "pioneer-bs":
      currentTitle.innerText = "Balance Sheet";
      dateBadge.innerText = "Pioneer Advertising";
      break;
    case "franklin-bs":
      currentTitle.innerText = "Classified Balance Sheet";
      dateBadge.innerText = "Franklin Company";
      break;
    case "southwest-bs":
      currentTitle.innerText = "Balance Sheet (partial)";
      dateBadge.innerText = "Southwest Airlines Co.";
      break;
    case "alphabet-bs":
      currentTitle.innerText = "Balance Sheet (partial)";
      dateBadge.innerText = "Alphabet Inc.";
      break;
    case "tesla-bs":
      currentTitle.innerText = "Balance Sheet (partial)";
      dateBadge.innerText = "Tesla Motors, Inc.";
      break;
    case "disney-bs":
      currentTitle.innerText = "Balance Sheet (partial)";
      dateBadge.innerText = "The Walt Disney Company";
      break;
    case "nike-bs":
      currentTitle.innerText = "Balance Sheet (partial)";
      dateBadge.innerText = "Nike, Inc.";
      break;
    case "netflix-liab":
      currentTitle.innerText = "Balance Sheet (partial)";
      dateBadge.innerText = "Netflix, Inc. (Liabilities)";
      break;
    case "netflix-equity":
      currentTitle.innerText = "Balance Sheet (partial)";
      dateBadge.innerText = "Netflix, Inc. (Equity)";
      break;
    case "softbyte-bs":
      currentTitle.innerText = "Balance Sheet";
      dateBadge.innerText = "Softbyte";
      break;
    case "cash-flow-statement":
      currentTitle.innerText = "Statement of Cash Flows";
      dateBadge.innerText = "Softbyte";
      break;
    case "pioneer-tb-regular":
      currentTitle.innerText = "Trial Balance";
      dateBadge.innerText = "Pioneer Advertising";
      break;
    case "snowgo-tb":
      currentTitle.innerText = "Trial Balance";
      dateBadge.innerText = "SnowGo Company";
      break;
    case "pioneer-tb-adjusted":
      currentTitle.innerText = "Adjusted Trial Balance";
      dateBadge.innerText = "Pioneer Advertising";
      break;
    case "pioneer-tb":
      currentTitle.innerText = "Post-Closing Trial Balance";
      dateBadge.innerText = "Pioneer Advertising";
      break;
    case "comparison":
      currentTitle.innerText = "Classified vs Unclassified Comparison";
      dateBadge.innerText = "Interactive Mapping Mode";
      break;
    case "mapping-tool":
      currentTitle.innerText = "Trial Balance Mapping Guide";
      dateBadge.innerText = "Adjusted Trial Balance Flows";
      break;
  }

  // Close Inspector drawer when shifting tabs to clean up screen space
  closeDrawer();
}

/* ==========================================================================
   Account Inspector Detail Drawer Drawer Controls
   ========================================================================== */
function initAccountInspector() {
  const closeDrawerBtn = document.getElementById("close-drawer");
  const detailDrawer = document.getElementById("detail-drawer");
  
  // Hook up click listener to any element with data-account attribute
  document.addEventListener("click", (e) => {
    const inspectTarget = e.target.closest("[data-account]");
    if (inspectTarget) {
      const accountId = inspectTarget.getAttribute("data-account");
      if (accountId && accountDefinitions[accountId]) {
        // Clear all highlights
        document.querySelectorAll("[data-account]").forEach(r => r.classList.remove("highlighted", "asset-highlighted", "liability-highlighted", "equity-highlighted"));
        
        const details = accountDefinitions[accountId];
        let classColor = "asset-highlighted";
        if (details.classification.includes("Liability") || details.classification.includes("non-current") || details.classification.includes("Expense")) {
          classColor = "liability-highlighted";
        } else if (details.classification.includes("Equity") || details.classification.includes("Capital") || details.classification.includes("Stockholders") || details.classification.includes("Drawings") || details.classification.includes("Revenue")) {
          classColor = "equity-highlighted";
        }
        inspectTarget.classList.add("highlighted", classColor);
        
        inspectAccount(accountId);
      }
    }
  });

  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeDrawer);
}

function inspectAccount(accountId) {
  const drawerContent = document.getElementById("drawer-content");
  const detailDrawer = document.getElementById("detail-drawer");
  const info = accountDefinitions[accountId];

  if (!info || !drawerContent || !detailDrawer) return;

  // Determine classification tag class
  let tagClass = "tag-asset";
  if (info.classification.includes("Liability") || info.classification.includes("non-current") || info.classification.includes("Expense")) {
    tagClass = "tag-liability";
  } else if (info.classification.includes("Equity") || info.classification.includes("Capital") || info.classification.includes("Stockholders") || info.classification.includes("Drawings") || info.classification.includes("Revenue")) {
    tagClass = "tag-equity";
  }

  drawerContent.innerHTML = `
    <div class="drawer-title-block">
      <h2>${info.name}</h2>
      <div class="class-tag ${tagClass}">${info.classification}</div>
    </div>

    <div class="drawer-meta">
      <div class="meta-row">
        <span>Normal Balance</span>
        <span>${info.normalBalance}</span>
      </div>
      <div class="meta-row">
        <span>Financial Statement</span>
        <span>Ledger / Worksheet</span>
      </div>
    </div>

    <div class="drawer-section">
      <h4>Account Definition</h4>
      <p>${info.definition}</p>
    </div>

    <div class="drawer-section">
      <h4>Accounting Impact & Equations</h4>
      <p>How it is computed or positioned on statements:</p>
      <div class="drawer-formula">${info.formula}</div>
    </div>
  `;

  detailDrawer.classList.add("open");
}

function closeDrawer() {
  const drawer = document.getElementById("detail-drawer");
  if (drawer) drawer.classList.remove("open");
  // Clean up highlights
  document.querySelectorAll("[data-account]").forEach(r => r.classList.remove("highlighted", "asset-highlighted", "liability-highlighted", "equity-highlighted"));
}

/* ==========================================================================
   Trial Balance Simulator Operations
   ========================================================================== */
function initTrialBalanceSimulator() {
  renderTrialBalance();

  const resetBtn = document.getElementById("reset-tb-btn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      trialBalanceState = JSON.parse(JSON.stringify(defaultTrialBalance));
      renderTrialBalance();
      calculateTrialBalance();
    });
  }
}

function renderTrialBalance() {
  const tbody = document.getElementById("trial-balance-body");
  if (!tbody) return;
  tbody.innerHTML = "";

  trialBalanceState.forEach((account, idx) => {
    const tr = document.createElement("tr");
    
    // Check if debit or credit has changed from defaults
    const original = defaultTrialBalance.find(d => d.id === account.id);
    const debitChanged = account.debit !== original.debit;
    const creditChanged = account.credit !== original.credit;
    
    const debitCellContent = account.isDebitEditable
      ? `<input type="number" class="input-tb ${debitChanged ? 'changed' : ''}" value="${account.debit}" data-idx="${idx}" data-field="debit">`
      : `<span class="text-muted">—</span>`;
      
    const creditCellContent = account.isCreditEditable
      ? `<input type="number" class="input-tb ${creditChanged ? 'changed' : ''}" value="${account.credit}" data-idx="${idx}" data-field="credit">`
      : `<span class="text-muted">—</span>`;

    tr.innerHTML = `
      <td class="font-medium">${account.name}</td>
      <td class="text-right">${debitCellContent}</td>
      <td class="text-right">${creditCellContent}</td>
    `;

    tbody.appendChild(tr);
  });

  // Add event listeners to input changes
  document.querySelectorAll(".input-tb").forEach(input => {
    input.addEventListener("input", handleSimulatorInputChange);
  });

  // Run initial calculation
  calculateTrialBalance();
}

function handleSimulatorInputChange(e) {
  const idx = parseInt(e.target.getAttribute("data-idx"));
  const field = e.target.getAttribute("data-field");
  const value = parseFloat(e.target.value) || 0;

  // Update state
  trialBalanceState[idx][field] = value;

  // Re-run computations
  calculateTrialBalance();

  // Add "changed" highlighting if it differs from default values
  const original = defaultTrialBalance[idx];
  if (value !== original[field]) {
    e.target.classList.add("changed");
  } else {
    e.target.classList.remove("changed");
  }
}

function calculateTrialBalance() {
  let totalDebit = 0;
  let totalCredit = 0;

  trialBalanceState.forEach(account => {
    totalDebit += account.debit;
    totalCredit += account.credit;
  });

  const diff = Math.abs(totalDebit - totalCredit);
  const isBalanced = diff === 0;

  const totalDebitEl = document.getElementById("tb-total-debit");
  const totalCreditEl = document.getElementById("tb-total-credit");
  if (!totalDebitEl || !totalCreditEl) return;

  // Update table footers
  totalDebitEl.innerText = formatCurrency(totalDebit);
  totalCreditEl.innerText = formatCurrency(totalCredit);

  // Update Console Display Metrics
  const consoleDebitVal = document.getElementById("console-debit-val");
  const consoleCreditVal = document.getElementById("console-credit-val");
  const consoleDiff = document.getElementById("console-diff");
  const statusBadge = document.getElementById("console-status");
  const alertBox = document.getElementById("trial-balance-alert");
  const alertText = document.getElementById("trial-balance-alert-text");

  if (consoleDebitVal) consoleDebitVal.innerText = formatCurrency(totalDebit);
  if (consoleCreditVal) consoleCreditVal.innerText = formatCurrency(totalCredit);
  if (consoleDiff) consoleDiff.innerText = formatCurrency(diff);

  // Visual Meter calculations
  const totalBoth = totalDebit + totalCredit;
  const debitPct = totalBoth > 0 ? (totalDebit / totalBoth) * 100 : 50;
  const creditPct = totalBoth > 0 ? (totalCredit / totalBoth) * 100 : 50;

  const debitMeter = document.querySelector(".meter-fill-debit");
  const creditMeter = document.querySelector(".meter-fill-credit");
  if (debitMeter) debitMeter.style.width = `${debitPct}%`;
  if (creditMeter) creditMeter.style.width = `${creditPct}%`;

  const marker = document.getElementById("imbalance-bar-marker");

  if (isBalanced) {
    // Balanced state styling
    if (statusBadge) {
      statusBadge.innerText = "BALANCED";
      statusBadge.className = "val badge success-badge";
    }
    
    if (alertBox && alertText) {
      alertBox.className = "alert-box success-alert";
      alertText.innerHTML = "Ledger is balanced: Debits equal Credits ($" + formatNumberCommas(totalDebit) + "). Ready for closing accounts.";
      alertBox.querySelector("i").setAttribute("data-lucide", "check-circle");
    }
    
    if (marker) marker.style.display = "none";
  } else {
    // Imbalanced state styling
    if (statusBadge) {
      statusBadge.innerText = "IMBALANCED";
      statusBadge.className = "val badge error-badge";
    }

    if (alertBox && alertText) {
      alertBox.className = "alert-box error-alert";
      
      let errorMsg = `Out of Balance by <strong>$${formatNumberCommas(diff)}</strong>. Check your entries! `;
      
      if (diff % 9 === 0) {
        errorMsg += `Note: The difference is divisible by 9, indicating a potential <strong>transposition error</strong> or decimal slide.`;
      } else {
        errorMsg += `Verify your debit assets or credit payables. A double-entry matching error has occurred.`;
      }
      alertText.innerHTML = errorMsg;
      alertBox.querySelector("i").setAttribute("data-lucide", "alert-triangle");
    }

    if (marker) {
      marker.style.display = "block";
      marker.style.left = `${debitPct}%`;
    }
  }
  
  // Refresh Lucide Icons (in case we changed innerHTML on the alert icons)
  lucide.createIcons();
}

/* ==========================================================================
   Comparison Sidebar Mappings (Hover highlights)
   ========================================================================== */
function initComparisonMapper() {
  const pioneerItems = document.querySelectorAll("#pioneer-comp-list .comp-item");
  const franklinCats = document.querySelectorAll("#franklin-comp-list .comp-category-box");

  pioneerItems.forEach(item => {
    const targetMap = item.getAttribute("data-map");
    
    item.addEventListener("mouseenter", () => {
      // Highlight the linked category card
      const linkedBox = document.getElementById(`cat-${targetMap}`);
      if (linkedBox) {
        linkedBox.classList.add("connected");
      }
      item.classList.add("connected");
    });

    item.addEventListener("mouseleave", () => {
      // Clear linked category highlights
      franklinCats.forEach(cat => cat.classList.remove("connected"));
      item.classList.remove("connected");
    });
  });

  // Inverse hover highlights
  franklinCats.forEach(cat => {
    const catId = cat.id.replace("cat-", "");
    
    cat.addEventListener("mouseenter", () => {
      pioneerItems.forEach(item => {
        if (item.getAttribute("data-map") === catId) {
          item.classList.add("connected");
        }
      });
      cat.classList.add("connected");
    });

    cat.addEventListener("mouseleave", () => {
      pioneerItems.forEach(item => item.classList.remove("connected"));
      cat.classList.remove("connected");
    });
  });
}

/* ==========================================================================
   Trial Balance Mapping Flow Highlights
   ========================================================================== */
function initAdjustedTBFlowMapper() {
  const listItems = document.querySelectorAll("#adjusted-tb-map-list .comp-item");
  listItems.forEach(item => {
    const flowTarget = item.getAttribute("data-flow");
    
    item.addEventListener("mouseenter", () => {
      const targetBox = document.getElementById(`flow-${flowTarget}`);
      if (targetBox) {
        targetBox.classList.add("connected");
      }
      item.classList.add("connected");
    });

    item.addEventListener("mouseleave", () => {
      const targetBox = document.getElementById(`flow-${flowTarget}`);
      if (targetBox) {
        targetBox.classList.remove("connected");
      }
      item.classList.remove("connected");
    });
  });
}

/* ==========================================================================
   Search & Filter logic
   ========================================================================== */
function initSearch() {
  const searchInput = document.getElementById("search-input");
  const clearBtn = document.getElementById("search-clear");

  if (searchInput && clearBtn) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      
      if (query.length > 0) {
        clearBtn.style.display = "flex";
        filterTables(query);
      } else {
        clearBtn.style.display = "none";
        clearFilter();
      }
    });

    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      clearBtn.style.display = "none";
      clearFilter();
    });
  }
}

function filterTables(query) {
  const rows = document.querySelectorAll(".statement-table tbody tr");
  
  rows.forEach(row => {
    // Exclude header sections or subtotals
    if (row.classList.contains("header-row") || row.classList.contains("subtotal-row") || row.classList.contains("total-row")) return;
    
    const accountName = row.innerText.toLowerCase();
    
    if (accountName.includes(query)) {
      row.style.display = "";
      row.style.opacity = "1";
    } else {
      row.style.display = "none";
      row.style.opacity = "0";
    }
  });
}

function clearFilter() {
  const rows = document.querySelectorAll(".statement-table tbody tr");
  rows.forEach(row => {
    row.style.display = "";
    row.style.opacity = "1";
  });
}

/* ==========================================================================
   Formatters & Utilities
   ========================================================================== */
function formatCurrency(val) {
  return "$" + formatNumberCommas(val);
}

function formatNumberCommas(x) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}
