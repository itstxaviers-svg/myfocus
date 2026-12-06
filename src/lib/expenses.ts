import type { Expense, IncomeCurrency } from '../types';

export const expenseCategories = ['Food','Car','Taxes','Loan','Rent','Gifts','Savings','Internet','Lessons','Wildberries','OZON','Repair','Hair','Other'];
export function expenseCategory(expense:Expense):string|undefined {
  if(expense.category?.trim()) return expense.category.trim();
  const note=expense.note.trim().toLocaleLowerCase();
  const rules:[RegExp,string][]=[[/^(еда|продукты|молоко|молоко и мясо|мясо|milk|пельмени|шоколад|хинкали|пицца)(\b|\s|,|$)/u,'Food'],[/^(машина|бензин|щетка и антифриз машина)$/u,'Car'],[/^налог(и)?$/u,'Taxes'],[/^кредит$/u,'Loan'],[/^аренда(\s|$)/u,'Rent'],[/^(подарок|подарки)(\s|$)/u,'Gifts'],[/^(savings|накопление)$/u,'Savings'],[/^интернет$/u,'Internet'],[/^(танцы и скрипка|скрипка)$/u,'Lessons'],[/^вб$/u,'Wildberries'],[/^(ozon|озон)$/u,'OZON'],[/^(ремонт|repair)$/u,'Repair'],[/^волосы$/u,'Hair'],[/^прочее$/u,'Other']];
  return rules.find(([pattern])=>pattern.test(note))?.[1];
}

export const expensesForMonth = (expenses:Expense[],monthKey:string,currency?:IncomeCurrency) => expenses.filter(expense=>expense.spentAt.startsWith(`${monthKey}-`)&&(!currency||expense.currency===currency));
export const totalExpensesForMonth = (expenses:Expense[],monthKey:string,currency?:IncomeCurrency) => expensesForMonth(expenses,monthKey,currency).reduce((sum,expense)=>sum+expense.amount,0);
export const remainingForMonth = (income:number,expenses:Expense[],monthKey:string,currency?:IncomeCurrency) => income-totalExpensesForMonth(expenses,monthKey,currency);
