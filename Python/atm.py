balance = 1000.0

while True:
    print("\n--- ATM MENU ---")
    print("1. Check Balance")
    print("2. Deposit Money")
    print("3. Withdraw Money")
    print("4. Exit")

    choice = input("Enter your choice (1-4): ")

    if choice == "":
        print("Your balance is: Rs.", balance)

    elif choice == "2":
        amount = float(input("Enter deposit amount: Rs. "))
        balance = balance + amount
        print("Deposit successful.")
        print("New balance is: Rs.", balance)

    elif choice == "3":
        amount = float(input("Enter withdrawal amount: Rs. "))

        if amount > balance:
            print("Insufficient balance.")
        else:
            balance = balance - amount
            print("Withdrawal successful.")
            print("New balance is: Rs.", balance)

    elif choice == "4":
        print("Thank you for using the ATM.")
        break

    else:
        print("Invalid choice. Please try again.")