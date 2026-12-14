// localStorage utilities for Financial Advisor App

export interface Expense {
  id: string;
  amount: number;
  category: string;
  note: string;
  date: string;
}

export interface Income {
  id: string;
  amount: number;
  source: string;
  note: string;
  date: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  date: string;
}

export interface Budget {
  monthlyBudget: number;
}

export interface RiskProfile {
  profile: 'conservative' | 'balanced' | 'aggressive';
}

const STORAGE_KEYS = {
  EXPENSES: 'financial_advisor_expenses',
  INCOMES: 'financial_advisor_incomes',
  GOALS: 'financial_advisor_goals',
  BUDGET: 'financial_advisor_budget',
  RISK_PROFILE: 'financial_advisor_risk_profile',
};

// Generic storage functions
const getFromStorage = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error);
    return defaultValue;
  }
};

const setToStorage = <T>(key: string, value: T): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error writing ${key} to localStorage:`, error);
  }
};

// Expenses
export const getExpenses = (): Expense[] => getFromStorage(STORAGE_KEYS.EXPENSES, []);
export const saveExpenses = (expenses: Expense[]): void => setToStorage(STORAGE_KEYS.EXPENSES, expenses);

// Incomes
export const getIncomes = (): Income[] => getFromStorage(STORAGE_KEYS.INCOMES, []);
export const saveIncomes = (incomes: Income[]): void => setToStorage(STORAGE_KEYS.INCOMES, incomes);

// Goals
export const getGoals = (): Goal[] => getFromStorage(STORAGE_KEYS.GOALS, []);
export const saveGoals = (goals: Goal[]): void => setToStorage(STORAGE_KEYS.GOALS, goals);

// Budget
export const getBudget = (): Budget => getFromStorage(STORAGE_KEYS.BUDGET, { monthlyBudget: 0 });
export const saveBudget = (budget: Budget): void => setToStorage(STORAGE_KEYS.BUDGET, budget);

// Risk Profile
export const getRiskProfile = (): RiskProfile => getFromStorage(STORAGE_KEYS.RISK_PROFILE, { profile: 'balanced' });
export const saveRiskProfile = (profile: RiskProfile): void => setToStorage(STORAGE_KEYS.RISK_PROFILE, profile);
