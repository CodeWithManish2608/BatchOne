class BankAccount{
    private balance = 1000

    getBalance()
    {
        return this.balance
    }
}

const ac = new BankAccount()

console.log(ac.getBalance())

/*
class BankAccount {
    private _balance = 1000; // Use an underscore so it doesn't clash with the get/set name

    // Getter: reads the value
    get balance(): number {
        return this._balance;
    }

    // Setter: updates the value (with optional validation)
    set balance(amount: number) {
        if (amount < 0) {
            console.log("Balance cannot be negative");
            return;
        }
        this._balance = amount;
    }
}

const ac = new BankAccount();

// 1. Using 'get' (Notice there are NO parentheses ()!)
console.log(ac.balance); // Output: 1000

// 2. Using 'set' (Assign it using = just like a variable)
ac.balance = 2500;
console.log(ac.balance); // Output: 2500

// 3. Testing the validation inside 'set'
ac.balance = -500;       // Output: Balance cannot be negative
console.log(ac.balance); // Output: 2500
*/